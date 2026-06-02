'use client';

import React from 'react';
import { 
  Settings, 
  User, 
  Key, 
  Cpu, 
  Database,
  Check
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export default function SettingsPage() {
  const user = useAuthStore(state => state.user);

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Header */}
      <div>
        <span className="px-2.5 py-1 rounded-full bg-brandPrimary/10 border border-brandPrimary/20 text-[10px] font-bold text-brandPrimary uppercase tracking-widest">
          App Configurations
        </span>
        <h1 className="text-2xl font-bold text-white mt-3 mb-1">Account & Model Settings</h1>
        <p className="text-sm text-gray-400">Manage account information, check subscription tiers, and monitor active Gemini LLM models.</p>
      </div>

      <div className="space-y-6">
        {/* Profile Card */}
        <div className="glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center border-b border-white/5 pb-3">
            <User size={16} className="text-brandPrimary mr-2" />
            User Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Full Name</label>
              <input
                type="text"
                disabled
                value={user?.name || 'Sufiyan Mansoor'}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-gray-300 focus:outline-none focus:border-brandPrimary transition-all cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || 'sufiyan.mansoor@example.com'}
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-gray-300 focus:outline-none focus:border-brandPrimary transition-all cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* AI Client Card */}
        <div className="glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center border-b border-white/5 pb-3">
            <Cpu size={16} className="text-brandAccent mr-2" />
            AI Client Metrics
          </h3>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-white block">Active Generative Model</span>
                <span className="text-[10px] text-gray-500">Google Gemini AI Engine</span>
              </div>
              <span className="px-2.5 py-1 bg-brandAccent/10 text-brandAccent font-bold text-[10px] uppercase rounded-lg border border-brandAccent/20">
                gemini-1.5-flash
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-white block">API Connection Status</span>
                <span className="text-[10px] text-gray-500">Provided by Backend Env</span>
              </div>
              <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 font-bold text-[10px] uppercase rounded-lg border border-emerald-500/20 flex items-center">
                <Check size={10} className="mr-1" /> Active
              </span>
            </div>
          </div>
        </div>

        {/* DB Connection Card */}
        <div className="glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-white flex items-center border-b border-white/5 pb-3">
            <Database size={16} className="text-brandSecondary mr-2" />
            Database Synchronization
          </h3>

          <div className="space-y-3">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-white block">Active Database Driver</span>
                <span className="text-[10px] text-gray-500">MongoDB Persistence layer</span>
              </div>
              <span className="px-2.5 py-1 bg-brandSecondary/10 text-brandSecondary font-bold text-[10px] uppercase rounded-lg border border-brandSecondary/20">
                Mongoose ODM
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
