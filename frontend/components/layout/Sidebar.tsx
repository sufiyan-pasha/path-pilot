'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  MessageSquare, 
  Map, 
  Award, 
  Briefcase, 
  TrendingUp, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const sidebarItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Resume Analysis', path: '/resume', icon: FileText },
  { name: 'AI Mentor', path: '/chat', icon: MessageSquare },
  { name: 'Personalized Roadmap', path: '/roadmap', icon: Map },
  { name: 'Skill Gap Analyzer', path: '/skills', icon: Award },
  { name: 'Projects', path: '/projects', icon: Briefcase },
  { name: 'Analytics', path: '/analytics', icon: TrendingUp },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const logout = useAuthStore(state => state.logout);
  const user = useAuthStore(state => state.user);
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-cardBg/80 border border-white/10 text-white hover:bg-cardBg transition-colors"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          onClick={toggleSidebar}
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 w-64 lg:w-64 glass-panel border-r border-white/5 flex flex-col justify-between
        transition-transform duration-300 lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Top Header Section */}
        <div>
          <div className="h-20 flex items-center px-6 border-b border-white/5">
            <Link href="/dashboard" className="flex items-center space-x-2" onClick={() => setIsOpen(false)}>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brandPrimary to-brandSecondary flex items-center justify-center font-bold text-white shadow-glow-primary">
                P
              </div>
              <div>
                <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-brandAccent">
                  Path Pilot
                </span>
                <p className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">AI Career Navigator</p>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path || pathname?.startsWith(item.path + '/');
              return (
                <Link
                  key={item.name}
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium
                    ${isActive 
                      ? 'bg-gradient-to-r from-brandPrimary/20 to-brandSecondary/10 text-white border-l-2 border-brandPrimary shadow-glow-primary/5' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <Icon size={18} className={`mr-3 transition-colors ${isActive ? 'text-brandPrimary' : 'text-gray-400 group-hover:text-white'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User profile / Logout Area */}
        <div className="p-4 border-t border-white/5 space-y-3 bg-black/20">
          {user && (
            <div className="flex items-center px-2">
              <div className="w-9 h-9 rounded-full bg-brandSecondary/30 border border-white/10 flex items-center justify-center font-semibold text-brandAccent text-sm uppercase">
                {user.name.slice(0, 2)}
              </div>
              <div className="ml-3 overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
              </div>
            </div>
          )}

          <button
            onClick={() => {
              setIsOpen(false);
              logout();
            }}
            className="w-full flex items-center px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors text-sm font-medium"
          >
            <LogOut size={18} className="mr-3" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
