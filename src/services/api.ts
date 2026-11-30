import type {
  AppNotification,
  AuthResponse,
  AuthStatusResponse,
  AuthUser,
  CreateNotificationInput,
  CreateThinkerInput,
  CreateTopicInput,
  ImageKitStatusResponse,
  ImageUploadResponse,
  PortalConfigResponse,
  Thinker,
  Topic,
  UserPermission,
} from '../../shared/types.ts';

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof (data as { error?: unknown }).error === 'string'
        ? (data as { error: string }).error
        : `Request failed with status ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

function authHeaders(token: string | null): Record<string, string> {
  if (!token) return { 'Content-Type': 'application/json' };
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export const authApi = {
  async status(): Promise<AuthStatusResponse> {
    const res = await fetch('/api/auth/status', { credentials: 'include' });
    return await handleResponse<AuthStatusResponse>(res);
  },

  async register(payload: { name: string; email: string; password: string }): Promise<AuthResponse> {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await handleResponse<AuthResponse>(res);
  },

  async login(payload: { email: string; password: string }): Promise<AuthResponse> {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await handleResponse<AuthResponse>(res);
  },

  async claimAdmin(payload: { name: string; email: string; password: string }): Promise<AuthResponse> {
    const res = await fetch('/api/auth/claim-admin', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await handleResponse<AuthResponse>(res);
  },

  async adminPasscodeLogin(payload: {
    passcode: string;
    name?: string;
    email?: string;
  }): Promise<AuthResponse> {
    const res = await fetch('/api/auth/admin-passcode', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return await handleResponse<AuthResponse>(res);
  },

  async refresh(): Promise<AuthResponse | null> {
    const res = await fetch('/api/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    });
    if (res.status === 401 || res.status === 403) {
      return null;
    }
    return await handleResponse<AuthResponse>(res);
  },

  async logout(): Promise<void> {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    }).catch(() => undefined);
  },

  async listUsers(token: string): Promise<AuthUser[]> {
    const res = await fetch('/api/auth/users', {
      credentials: 'include',
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await handleResponse<{ users: AuthUser[] }>(res);
    return data.users;
  },

  async updateUserPermissions(
    token: string,
    userId: string,
    permissions: UserPermission[]
  ): Promise<AuthUser> {
    const res = await fetch(`/api/auth/users/${encodeURIComponent(userId)}/permissions`, {
      method: 'PATCH',
      credentials: 'include',
      headers: authHeaders(token),
      body: JSON.stringify({ permissions }),
    });
    const data = await handleResponse<{ user: AuthUser }>(res);
    return data.user;
  },

  async setUserBlocked(
    token: string,
    userId: string,
    isBlocked: boolean,
    blockedReason?: string
  ): Promise<AuthUser> {
    const res = await fetch(`/api/auth/users/${encodeURIComponent(userId)}/block`, {
      method: 'PATCH',
      credentials: 'include',
      headers: authHeaders(token),
      body: JSON.stringify({ isBlocked, blockedReason }),
    });
    const data = await handleResponse<{ user: AuthUser }>(res);
    return data.user;
  },

  async deleteUser(token: string, userId: string): Promise<void> {
    const res = await fetch(`/api/auth/users/${encodeURIComponent(userId)}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: { Authorization: `Bearer ${token}` },
    });
    await handleResponse<{ deleted: boolean }>(res);
  },
};

export const thinkersApi = {
  async list(params?: { category?: string; q?: string }): Promise<Thinker[]> {
    const search = new URLSearchParams();
    if (params?.category && params.category !== 'all') {
      search.set('category', params.category);
    }
    if (params?.q?.trim()) {
      search.set('q', params.q.trim());
    }
    const qs = search.toString();
    const res = await fetch(`/api/thinkers${qs ? `?${qs}` : ''}`);
    const data = await handleResponse<{ thinkers: Thinker[] }>(res);
    return data.thinkers;
  },

  async getThinker(slug: string): Promise<Thinker> {
    const res = await fetch(`/api/thinkers/${encodeURIComponent(slug)}`);
    const data = await handleResponse<{ thinker: Thinker }>(res);
    return data.thinker;
  },

  async getTopic(thinkerSlug: string, topicSlug: string): Promise<{ thinker: Thinker; topic: Topic }> {
    const res = await fetch(
      `/api/thinkers/${encodeURIComponent(thinkerSlug)}/topics/${encodeURIComponent(topicSlug)}`
    );
    return await handleResponse<{ thinker: Thinker; topic: Topic }>(res);
  },

  async createThinker(payload: CreateThinkerInput, token: string): Promise<Thinker> {
    const res = await fetch('/api/thinkers', {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    const data = await handleResponse<{ thinker: Thinker }>(res);
    return data.thinker;
  },

  async addTopic(
    thinkerSlug: string,
    payload: CreateTopicInput,
    token: string
  ): Promise<{ thinker: Thinker; topic: Topic }> {
    const res = await fetch(`/api/thinkers/${encodeURIComponent(thinkerSlug)}/topics`, {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    return await handleResponse<{ thinker: Thinker; topic: Topic }>(res);
  },

  async updateTopic(
    thinkerSlug: string,
    topicSlug: string,
    payload: Partial<CreateTopicInput>,
    token: string
  ): Promise<{ thinker: Thinker; topic: Topic }> {
    const res = await fetch(
      `/api/thinkers/${encodeURIComponent(thinkerSlug)}/topics/${encodeURIComponent(topicSlug)}`,
      {
        method: 'PUT',
        headers: authHeaders(token),
        body: JSON.stringify(payload),
      }
    );
    return await handleResponse<{ thinker: Thinker; topic: Topic }>(res);
  },

  async updateThinkerImage(
    slug: string,
    payload: { imageUrl: string; imageFileId?: string },
    token: string
  ): Promise<Thinker> {
    const res = await fetch(`/api/thinkers/${encodeURIComponent(slug)}/image`, {
      method: 'PATCH',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    const data = await handleResponse<{ thinker: Thinker }>(res);
    return data.thinker;
  },

  async deleteThinker(slug: string, token: string): Promise<void> {
    const res = await fetch(`/api/thinkers/${encodeURIComponent(slug)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await handleResponse<{ deleted: boolean }>(res);
  },
};

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.readAsDataURL(file);
  });
}

export const imagesApi = {
  async status(): Promise<ImageKitStatusResponse> {
    const res = await fetch('/api/images/status');
    return await handleResponse<ImageKitStatusResponse>(res);
  },

  async upload(
    file: File,
    folder: 'sociology-thinkers' | 'sociology-topics',
    token: string
  ): Promise<ImageUploadResponse> {
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('Image must be smaller than 5 MB.');
    }
    const fileDataUrl = await readFileAsDataUrl(file);
    const res = await fetch('/api/images/upload', {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify({
        fileDataUrl,
        fileName: file.name,
        folder,
      }),
    });
    return await handleResponse<ImageUploadResponse>(res);
  },
};

export const portalApi = {
  async getConfig(): Promise<PortalConfigResponse> {
    const res = await fetch('/api/portal');
    return await handleResponse<PortalConfigResponse>(res);
  },

  async createMenu(
    payload: { label: string; labelBn?: string; slug?: string; order?: number; isActive?: boolean },
    token: string
  ): Promise<PortalConfigResponse> {
    const res = await fetch('/api/portal/menus', {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    return await handleResponse<PortalConfigResponse>(res);
  },

  async updateMenu(
    id: string,
    payload: { label?: string; labelBn?: string; order?: number; isActive?: boolean },
    token: string
  ): Promise<PortalConfigResponse> {
    const res = await fetch(`/api/portal/menus/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    return await handleResponse<PortalConfigResponse>(res);
  },

  async deleteMenu(id: string, token: string): Promise<PortalConfigResponse> {
    const res = await fetch(`/api/portal/menus/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await handleResponse<PortalConfigResponse>(res);
  },

  async createNews(
    payload: {
      title: string;
      titleBn?: string;
      tag?: string;
      linkUrl?: string;
      isActive?: boolean;
      broadcastNotification?: boolean;
    },
    token: string
  ): Promise<PortalConfigResponse> {
    const res = await fetch('/api/portal/news', {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    return await handleResponse<PortalConfigResponse>(res);
  },

  async updateNews(
    id: string,
    payload: { title?: string; titleBn?: string; tag?: string; linkUrl?: string; isActive?: boolean },
    token: string
  ): Promise<PortalConfigResponse> {
    const res = await fetch(`/api/portal/news/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    return await handleResponse<PortalConfigResponse>(res);
  },

  async deleteNews(id: string, token: string): Promise<PortalConfigResponse> {
    const res = await fetch(`/api/portal/news/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    return await handleResponse<PortalConfigResponse>(res);
  },
};

export const notificationsApi = {
  async list(): Promise<AppNotification[]> {
    const res = await fetch('/api/notifications');
    const data = await handleResponse<{ notifications: AppNotification[] }>(res);
    return data.notifications;
  },

  async create(
    payload: CreateNotificationInput,
    token: string
  ): Promise<{ notification: AppNotification; portalConfig?: PortalConfigResponse }> {
    const res = await fetch('/api/notifications', {
      method: 'POST',
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });
    return await handleResponse<{
      notification: AppNotification;
      portalConfig?: PortalConfigResponse;
    }>(res);
  },

  async remove(id: string, token: string): Promise<void> {
    const res = await fetch(`/api/notifications/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    await handleResponse<{ deleted: boolean }>(res);
  },
};

export function optimizeImageUrl(
  rawUrl?: string,
  opts?: { width?: number; height?: number }
): string | undefined {
  if (!rawUrl) return undefined;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return undefined;
    if (parsed.hostname.endsWith('ik.imagekit.io') && (opts?.width || opts?.height)) {
      const parts = ['fo-auto', 'q-85'];
      if (opts.width) parts.push(`w-${opts.width}`);
      if (opts.height) parts.push(`h-${opts.height}`);
      parsed.searchParams.set('tr', parts.join(','));
    }
    return parsed.toString();
  } catch {
    return undefined;
  }
}
