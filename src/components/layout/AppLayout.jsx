import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { useTheme } from '@/lib/ThemeContext';
import CygbotChat from '@/components/chat/CygbotChat';

export default function AppLayout() {
  const { theme } = useTheme();
  return (
    <div className={`${theme} min-h-screen bg-background grid-pattern`}>
      <Navbar />
      <main className="pt-14">
        <Outlet />
      </main>
      <CygbotChat />
    </div>
  );
}
