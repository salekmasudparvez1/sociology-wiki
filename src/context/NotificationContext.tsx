import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { AppNotification, CreateNotificationInput } from '../../shared/types.ts';
import { notificationsApi } from '../services/api.ts';
import { usePortal } from './PortalContext.tsx';

export type BrowserNotifPermission = NotificationPermission | 'unsupported';

interface NotificationContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  unreadIds: Set<string>;
  activeAnnouncement: AppNotification | null;
  voiceEnabled: boolean;
  browserPermission: BrowserNotifPermission;
  toggleVoice: () => void;
  requestBrowserPermission: () => Promise<BrowserNotifPermission>;
  sendTestBrowserNotification: () => Promise<boolean>;
  dismissAnnouncement: () => void;
  markAllRead: () => void;
  markOneRead: (id: string) => void;
  publishNotification: (
    payload: CreateNotificationInput,
    token: string
  ) => Promise<AppNotification>;
  deleteNotification: (id: string, token: string) => Promise<void>;
  refreshNotifications: () => Promise<void>;
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);
const BROADCAST_CHANNEL_NAME = 'sociology-thinkers-notifications';

function getSafeUrl(raw: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '/';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') return parsed.toString();
  } catch {
    // fallback
  }
  return '/';
}

function navigateToSafeUrl(rawUrl: string): void {
  const safeUrl = getSafeUrl(rawUrl);
  if (safeUrl.startsWith('/')) {
    window.history.pushState({}, '', safeUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  } else {
    window.location.assign(safeUrl);
  }
}

function playAnnouncementChime(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.setValueAtTime(880, now + 0.11);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.36);
    setTimeout(() => {
      ctx.close().catch(() => {});
    }, 500);
  } catch {
    // Ignore audio context restrictions
  }
}

function speakAnnouncement(notif: AppNotification): void {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const text = notif.message ? `${notif.title}. ${notif.message}` : notif.title;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 1.02;
    utter.pitch = 1.0;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors
  }
}

async function showBrowserPushNotification(notif: AppNotification): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  const safeUrl = getSafeUrl(notif.url);
  const title = notif.tag ? `${notif.tag}: ${notif.title}` : notif.title;
  const body = notif.message || `Tap to open ${safeUrl}`;

  if ('serviceWorker' in navigator) {
    try {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.active && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, {
          body,
          icon: '/pwa-192x192.png',
          badge: '/pwa-192x192.png',
          tag: notif.id,
          data: { url: safeUrl },
        });
        return true;
      }
    } catch {
      // Fall through to native window.Notification fallback
    }
  }

  try {
    const n = new Notification(title, {
      body,
      icon: '/pwa-192x192.png',
      tag: notif.id,
    });
    n.onclick = () => {
      window.focus();
      navigateToSafeUrl(safeUrl);
      n.close();
    };
    return true;
  } catch {
    return false;
  }
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { applyConfig } = usePortal();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadIds, setUnreadIds] = useState<Set<string>>(new Set());
  const [activeAnnouncement, setActiveAnnouncement] = useState<AppNotification | null>(null);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [browserPermission, setBrowserPermission] = useState<BrowserNotifPermission>(() =>
    typeof window !== 'undefined' && 'Notification' in window
      ? Notification.permission
      : 'unsupported'
  );

  const voiceEnabledRef = useRef(voiceEnabled);
  voiceEnabledRef.current = voiceEnabled;

  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const knownIdsRef = useRef<Set<string>>(new Set());
  const channelRef = useRef<BroadcastChannel | null>(null);

  const announceIncoming = useCallback(
    (notif: AppNotification, options?: { skipBroadcastChannel?: boolean }) => {
      setNotifications((prev) => {
        if (prev.some((item) => item.id === notif.id)) {
          return prev;
        }
        return [notif, ...prev].slice(0, 30);
      });

      if (knownIdsRef.current.has(notif.id)) {
        return;
      }
      knownIdsRef.current.add(notif.id);

      setUnreadIds((prev) => {
        const next = new Set(prev);
        next.add(notif.id);
        return next;
      });

      setActiveAnnouncement(notif);
      if (dismissTimerRef.current) {
        clearTimeout(dismissTimerRef.current);
      }
      dismissTimerRef.current = setTimeout(() => {
        setActiveAnnouncement((cur) => (cur?.id === notif.id ? null : cur));
      }, 12000);

      if (voiceEnabledRef.current) {
        playAnnouncementChime();
        if (notif.announceVoice !== false) {
          speakAnnouncement(notif);
        }
      }

      if (!options?.skipBroadcastChannel && channelRef.current) {
        try {
          channelRef.current.postMessage({ type: 'notification', payload: notif });
        } catch {
          // ignore
        }
      }

      void showBrowserPushNotification(notif);
    },
    []
  );

  const refreshNotifications = useCallback(async () => {
    try {
      const list = await notificationsApi.list();
      setNotifications(list);
      for (const item of list) {
        knownIdsRef.current.add(item.id);
      }
    } catch {
      // Keep current notifications on transient failure
    }
  }, []);

  useEffect(() => {
    let active = true;
    let source: EventSource | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

    if (typeof BroadcastChannel !== 'undefined') {
      const bc = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
      channelRef.current = bc;
      bc.onmessage = (event) => {
        if (!active || !event.data) return;
        if (event.data.type === 'notification' && event.data.payload?.id) {
          announceIncoming(event.data.payload as AppNotification, {
            skipBroadcastChannel: true,
          });
        } else if (event.data.type === 'notification_deleted' && event.data.id) {
          const id = event.data.id as string;
          setNotifications((prev) => prev.filter((item) => item.id !== id));
          setUnreadIds((prev) => {
            const next = new Set(prev);
            next.delete(id);
            return next;
          });
          setActiveAnnouncement((cur) => (cur?.id === id ? null : cur));
        }
      };
    }

    const handleSwMessage = (event: MessageEvent) => {
      if (event.data?.type === 'NAVIGATE_NOTIFICATION_URL' && typeof event.data.url === 'string') {
        navigateToSafeUrl(event.data.url);
      }
    };
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
    }

    async function init() {
      try {
        const list = await notificationsApi.list();
        if (!active) return;
        setNotifications(list);
        for (const item of list) {
          knownIdsRef.current.add(item.id);
        }
        if (list.length > 0) {
          setUnreadIds(new Set([list[0].id]));
        }
      } catch {
        // ignore initial load error
      }
    }

    function connectStream() {
      if (!active || typeof EventSource === 'undefined') return;
      source = new EventSource('/api/notifications/stream');

      source.addEventListener('notification', (event) => {
        if (!active) return;
        try {
          const parsed = JSON.parse((event as MessageEvent).data) as AppNotification;
          if (parsed && parsed.id) {
            announceIncoming(parsed);
          }
        } catch {
          // ignore malformed SSE event
        }
      });

      source.addEventListener('notification_deleted', (event) => {
        if (!active) return;
        try {
          const parsed = JSON.parse((event as MessageEvent).data) as { id?: string };
          if (parsed.id) {
            setNotifications((prev) => prev.filter((item) => item.id !== parsed.id));
            setUnreadIds((prev) => {
              const next = new Set(prev);
              next.delete(parsed.id!);
              return next;
            });
            setActiveAnnouncement((cur) => (cur?.id === parsed.id ? null : cur));
          }
        } catch {
          // ignore
        }
      });

      source.onerror = () => {
        if (source) {
          source.close();
          source = null;
        }
        if (active) {
          reconnectTimer = setTimeout(connectStream, 5000);
        }
      };
    }

    void init();
    connectStream();

    return () => {
      active = false;
      if (source) source.close();
      if (reconnectTimer) clearTimeout(reconnectTimer);
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
      if (channelRef.current) {
        channelRef.current.close();
        channelRef.current = null;
      }
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      }
    };
  }, [announceIncoming]);

  const toggleVoice = useCallback(() => {
    setVoiceEnabled((prev) => !prev);
  }, []);

  const requestBrowserPermission = useCallback(async (): Promise<BrowserNotifPermission> => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserPermission('unsupported');
      return 'unsupported';
    }
    const result = await Notification.requestPermission();
    setBrowserPermission(result);
    return result;
  }, []);

  const sendTestBrowserNotification = useCallback(async (): Promise<boolean> => {
    let perm = browserPermission;
    if (perm === 'default') {
      perm = await requestBrowserPermission();
    }
    if (perm !== 'granted') return false;
    return await showBrowserPushNotification({
      id: `test-${Date.now()}`,
      tag: 'Sociology Thinkers',
      title: 'Browser Notifications Active',
      message: 'New announcement URLs will notify you directly in your browser.',
      url: '/',
      createdAt: new Date().toISOString(),
    });
  }, [browserPermission, requestBrowserPermission]);

  const dismissAnnouncement = useCallback(() => {
    setActiveAnnouncement(null);
  }, []);

  const markAllRead = useCallback(() => {
    setUnreadIds(new Set());
  }, []);

  const markOneRead = useCallback((id: string) => {
    setUnreadIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const publishNotification = useCallback(
    async (payload: CreateNotificationInput, token: string): Promise<AppNotification> => {
      const res = await notificationsApi.create(payload, token);
      if (res.portalConfig) {
        applyConfig(res.portalConfig);
      }
      announceIncoming(res.notification);
      return res.notification;
    },
    [announceIncoming, applyConfig]
  );

  const deleteNotification = useCallback(async (id: string, token: string): Promise<void> => {
    await notificationsApi.remove(id, token);
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    setUnreadIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    setActiveAnnouncement((cur) => (cur?.id === id ? null : cur));
    if (channelRef.current) {
      try {
        channelRef.current.postMessage({ type: 'notification_deleted', id });
      } catch {
        // ignore
      }
    }
  }, []);

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount: unreadIds.size,
        unreadIds,
        activeAnnouncement,
        voiceEnabled,
        browserPermission,
        toggleVoice,
        requestBrowserPermission,
        sendTestBrowserNotification,
        dismissAnnouncement,
        markAllRead,
        markOneRead,
        publishNotification,
        deleteNotification,
        refreshNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications(): NotificationContextValue {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotifications must be used inside NotificationProvider.');
  }
  return ctx;
}
