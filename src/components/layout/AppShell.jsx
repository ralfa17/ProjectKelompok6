import React from 'react';
import { TopBar } from './TopBar';
import { BottomNav } from './BottomNav';

/**
 * Kerangka utama KantinKu.
 * Mobile-first; di desktop konten dibatasi max-w-[1100px] di tengah.
 */
export function AppShell({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <TopBar />
      <main className="flex-1 w-full max-w-[1100px] mx-auto px-4 pt-4 pb-28 md:pb-12">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
