import React from 'react';
import type { Metadata } from 'next';
import '../styles/globals.css';
import ClientLayout from './ClientLayout';

export const metadata: Metadata = {
  title: 'Path Pilot — AI Career Navigator',
  description: 'Discover your dream career, analyze your resume with AI, uncover skill gaps, and build personalized roadmaps.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#07070f] text-gray-100 min-h-screen antialiased selection:bg-brandPrimary/35 selection:text-white">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
