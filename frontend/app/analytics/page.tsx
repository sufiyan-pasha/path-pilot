'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Compass, 
  BarChart,
  Award,
  Zap,
  Target
} from 'lucide-react';

export default function AnalyticsPage() {
  // Simulated analytics dataset
  const skillCategories = [
    { name: 'Frontend Languages (HTML/CSS/JS)', progress: 85, color: 'bg-brandPrimary' },
    { name: 'React & Component Libraries', progress: 75, color: 'bg-brandSecondary' },
    { name: 'Node.js & Express Server Ops', progress: 50, color: 'bg-brandAccent' },
    { name: 'MongoDB Datastores & Queries', progress: 65, color: 'bg-emerald-500' },
    { name: 'DevOps & Cloud Deployments', progress: 35, color: 'bg-amber-500' },
  ];

  const metrics = [
    { name: 'Career Readiness Index', val: '74%', desc: 'Gemini calculated market fit', icon: Target, color: 'text-brandPrimary bg-brandPrimary/10 border-brandPrimary/20' },
    { name: 'Study Time Logged', val: '124.5h', desc: 'Total hours accumulated', icon: Clock, color: 'text-brandAccent bg-brandAccent/10 border-brandAccent/20' },
    { name: 'Topics Covered', val: '12 / 18', desc: 'Curriculum concepts completed', icon: CheckCircle, color: 'text-brandSecondary bg-brandSecondary/10 border-brandSecondary/20' },
    { name: 'Milestone Projects', val: '3 / 6', desc: 'Practical builds completed', icon: Award, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
  ];

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <span className="px-2.5 py-1 rounded-full bg-brandAccent/10 border border-brandAccent/20 text-[10px] font-bold text-brandAccent uppercase tracking-widest">
          Performance Analytics
        </span>
        <h1 className="text-2xl font-bold text-white mt-3 mb-1">Learning & Readiness Analytics</h1>
        <p className="text-sm text-gray-400">Track your skill development and monitor benchmark scores calculated by Gemini AI.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.name} className="glass-panel p-5 rounded-2xl flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block">{m.name}</span>
                <span className="text-2xl font-black text-white block">{m.val}</span>
                <span className="text-[10px] text-gray-400 block leading-tight">{m.desc}</span>
              </div>
              <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${m.color}`}>
                <Icon size={18} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Skill Category Progress (Left double column) */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-3xl space-y-6">
          <div>
            <h3 className="text-base font-bold text-white">Skills Matrix Breakdown</h3>
            <p className="text-xs text-gray-400">Proficiency rates mapped from completed modules and projects</p>
          </div>

          <div className="space-y-5">
            {skillCategories.map((cat) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-300">{cat.name}</span>
                  <span className="text-white">{cat.progress}%</span>
                </div>
                <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full ${cat.color} rounded-full transition-all duration-1000`} style={{ width: `${cat.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Readiness overview (Right column) */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl bg-gradient-to-tr from-[#141026] via-[#0b0a14] to-[#06181f] border border-brandPrimary/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brandAccent/5 blur-xl pointer-events-none" />
            <h3 className="text-base font-bold text-white mb-2 flex items-center">
              <Zap size={16} className="text-brandAccent mr-2 animate-pulse" />
              Gemini Readiness Fit
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-6">
              Based on your parsed background and completed checkpoints, you are on track to exceed entry-level expectations in 3 months.
            </p>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-gray-400">Primary Fit</span>
                <span className="font-bold text-white">Full Stack Engineering</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-gray-400">Match score</span>
                <span className="font-bold text-brandAccent">86%</span>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <span className="text-gray-400">Target Preparation</span>
                <span className="font-bold text-emerald-400">Ready in 3 Months</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
