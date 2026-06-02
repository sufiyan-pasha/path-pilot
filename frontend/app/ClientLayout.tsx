'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuthStore } from '../store/useAuthStore';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

const publicPaths = ['/', '/login', '/signup'];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, checkAuth, isLoading } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (mounted && !isLoading) {
      const isPublic = publicPaths.includes(pathname);
      if (!isAuthenticated && !isPublic) {
        router.push('/login');
      } else if (isAuthenticated && isPublic && pathname !== '/') {
        router.push('/dashboard');
      }
    }
  }, [isAuthenticated, pathname, isLoading, mounted, router]);

  // Loading state with premium futuristic spinner
  if (!mounted || (isLoading && !isAuthenticated && !publicPaths.includes(pathname))) {
    return (
      <div className="fixed inset-0 bg-[#07070f] flex flex-col items-center justify-center z-50">
        {/* Floating gradient blobs behind loader */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-brandPrimary/10 blur-[80px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-brandAccent/10 blur-[80px] animate-pulse" />
        
        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brandPrimary to-brandSecondary p-0.5 animate-spin shadow-glow-primary">
            <div className="w-full h-full bg-[#07070f] rounded-2xl" />
          </div>
          <span className="mt-6 text-sm font-semibold tracking-widest text-gray-400 animate-pulse uppercase">
            Initializing Path Pilot...
          </span>
        </div>
      </div>
    );
  }

  const isPublic = publicPaths.includes(pathname);

  // If public route, render naked children (e.g. login, signup, landing)
  if (isPublic) {
    return <>{children}</>;
  }

  // Authenticated Dashboard Layout
  return (
    <div className="flex min-h-screen bg-[#07070f]">
      {/* Background radial effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brandPrimary/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brandSecondary/5 blur-[120px] pointer-events-none" />
      
      {/* Sidebar navigation */}
      <Sidebar />

      {/* Main workspace area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-h-screen">
        <Navbar />
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
