/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.tsx';
import { NotificationProvider } from './context/NotificationContext.tsx';
import { PortalProvider } from './context/PortalContext.tsx';
import { ReaderProvider } from './context/ReaderContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { MobileBottomBar } from './components/MobileBottomBar.tsx';
import { Footer } from './components/Footer.tsx';
import { BackToTop } from './components/BackToTop.tsx';
import { AddThinkerModal } from './components/AddThinkerModal.tsx';
import { AuthModal } from './components/AuthModal.tsx';
import { AdminRbacPanel } from './components/AdminRbacPanel.tsx';
import { NotificationAnnouncementBanner } from './components/NotificationAnnouncementBanner.tsx';
import { OfflineIndicator } from './components/OfflineIndicator.tsx';
import { PWAInstallBanner } from './components/PWAInstallBanner.tsx';
import { DirectoryPage } from './pages/DirectoryPage.tsx';
import { TopicDetailPage } from './pages/TopicDetailPage.tsx';

function AppShell() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [refreshSignal, setRefreshSignal] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#121316] text-stone-900 dark:text-stone-100">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenAddModal={() => setAddModalOpen(true)}
      />

      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <DirectoryPage
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                refreshSignal={refreshSignal}
                onOpenAddThinker={() => setAddModalOpen(true)}
              />
            }
          />
          <Route path="/thinkers/:slug" element={<TopicDetailPage />} />
          <Route path="/thinkers/:slug/topics/:topicSlug" element={<TopicDetailPage />} />
          <Route path="/admin" element={<AdminRbacPanel />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer onSelectCategory={setActiveCategory} />
      <MobileBottomBar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenAddModal={() => setAddModalOpen(true)}
      />
      <BackToTop />

      <AuthModal />
      <AddThinkerModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onCreated={() => {
          setRefreshSignal((n) => n + 1);
        }}
      />
      <NotificationAnnouncementBanner />
      <PWAInstallBanner />
      <OfflineIndicator />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <PortalProvider>
        <NotificationProvider>
          <ReaderProvider>
            <BrowserRouter>
              <AppShell />
            </BrowserRouter>
          </ReaderProvider>
        </NotificationProvider>
      </PortalProvider>
    </AuthProvider>
  );
}
