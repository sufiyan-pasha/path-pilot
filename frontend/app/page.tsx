'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Compass, 
  Cpu, 
  Map, 
  ShieldAlert, 
  MessageSquareCode, 
  ArrowRight 
} from 'lucide-react';

const features = [
  {
    title: 'Resume AI Analyzer',
    description: 'Upload your resume in PDF/TXT format and extract skills, strengths, and interest matching career paths.',
    icon: Cpu,
    color: 'from-brandPrimary to-indigo-400'
  },
  {
    title: 'Custom Roadmaps',
    description: 'Get sequential multi-phase learning roadmaps complete with documents, websites, practice tasks, and projects.',
    icon: Map,
    color: 'from-brandSecondary to-pink-500'
  },
  {
    title: 'AI Career Mentor',
    description: 'Ask resume questions, solve technical challenges, run mock interviews, and review progress with a smart chatbot.',
    icon: MessageSquareCode,
    color: 'from-brandAccent to-teal-400'
  },
  {
    title: 'Skill Gap Reports',
    description: 'Compare your capabilities with industry standards for any career domain and discover key action items.',
    icon: ShieldAlert,
    color: 'from-red-500 to-amber-500'
  }
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-[#07070f] text-gray-100 flex flex-col justify-between overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-15%] w-[60%] h-[60%] rounded-full bg-brandPrimary/10 blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-15%] w-[60%] h-[60%] rounded-full bg-brandSecondary/10 blur-[150px] pointer-events-none animate-pulse" />

      {/* Header */}
      <header className="max-w-7xl mx-auto w-full px-6 h-20 flex items-center justify-between z-10">
        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brandPrimary to-brandSecondary flex items-center justify-center font-bold text-white shadow-glow-primary">
            P
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Path Pilot
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <Link href="/login" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
            Log In
          </Link>
          <Link href="/signup" className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brandPrimary/40 text-sm font-medium transition-all">
            Sign Up
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto w-full px-6 py-12 lg:py-20 z-10 flex flex-col items-center justify-center flex-1">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl"
        >
          <span className="px-4 py-1.5 rounded-full bg-brandPrimary/10 border border-brandPrimary/20 text-xs font-semibold text-brandPrimary tracking-wider uppercase inline-flex items-center mb-6">
            <Compass size={14} className="mr-2 animate-spin-slow" /> GDG PESCE HACKATHON 2026
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            Navigate Your Career with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-brandPrimary via-brandSecondary to-brandAccent drop-shadow-glow">
              Gemini AI
            </span>
          </h1>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto font-medium">
            Path Pilot parses your profile to suggest matching domains, builds custom phase-wise learning paths with resource ecosystems, and mentors you via chat.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/signup" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brandPrimary to-brandSecondary hover:opacity-90 font-semibold text-white shadow-glow-primary flex items-center justify-center transition-all group"
            >
              Get Started Free 
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/login" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brandPrimary/40 font-semibold text-white transition-all flex items-center justify-center"
            >
              Explore Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 w-full"
        >
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.title} 
                className="glass-panel p-6 rounded-2xl glass-panel-hover flex flex-col justify-between"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} p-0.5 flex items-center justify-center text-white mb-6 shadow-md`}>
                    <div className="w-full h-full bg-[#0d0d1e]/90 rounded-[10px] flex items-center justify-center">
                      <Icon size={20} className="text-white" />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="h-16 border-t border-white/5 flex items-center justify-center z-10 text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Path Pilot. Built with Google Gemini AI SDK for the GDG PESCE "Build Your Own Chatbot" Hackathon.
      </footer>
    </div>
  );
}
