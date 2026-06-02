'use client';

import React from 'react';
import { Bell, Search } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export default function Navbar() {
  const user = useAuthStore(state => state.user);

  return (
    <header className="h-20 border-b border-white/5 bg-[#07070f]/50 backdrop-blur-md sticky top-0 z-30 px-6 lg:px-8 flex items-center justify-between">
      {/* Search Input Box */}
      <div className="relative w-64 lg:w-96 hidden md:block">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search size={16} className="text-gray-500" />
        </span>
        <input 
          type="text" 
          placeholder="Search career domains, skills, roadmaps..." 
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brandPrimary/50 focus:ring-1 focus:ring-brandPrimary/50 transition-all"
        />
      </div>

      {/* Mobile Title Placeholder */}
      <div className="md:hidden block">
        <span className="font-bold text-base bg-clip-text text-transparent bg-gradient-to-r from-brandPrimary to-brandSecondary">Path Pilot</span>
      </div>

      {/* Right controls */}
      <div className="flex items-center space-x-4">
        {/* Notification Bell */}
        <button className="p-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all relative">
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brandAccent shadow-glow-accent animate-pulse" />
        </button>

        {/* Profile Card snippet */}
        {user && (
          <div className="flex items-center space-x-3 border-l border-white/15 pl-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-semibold text-white">{user.name}</p>
              <p className="text-[9px] text-gray-500 font-medium">Professional Tier</p>
            </div>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brandPrimary to-brandSecondary flex items-center justify-center font-bold text-white shadow-glow-primary uppercase text-xs">
              {user.name.slice(0, 2)}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
