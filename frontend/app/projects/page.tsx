'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  Map, 
  Clock, 
  Cpu, 
  Github, 
  Search,
  ExternalLink,
  Lock,
  Compass
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function ProjectsPage() {
  const { activeRoadmap, fetchActiveRoadmap, isLoadingRoadmap } = useAppStore();
  const [filterDifficulty, setFilterDifficulty] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  useEffect(() => {
    fetchActiveRoadmap();
  }, [fetchActiveRoadmap]);

  // Aggregate all projects from the active roadmap phases
  const allProjects = activeRoadmap?.phases?.reduce((acc: any[], phase: any) => {
    if (phase.projects) {
      const projectsWithPhase = phase.projects.map((p: any) => ({
        ...p,
        phaseNumber: phase.phaseNumber,
        phaseTitle: phase.title
      }));
      return [...acc, ...projectsWithPhase];
    }
    return acc;
  }, []) || [];

  const filteredProjects = allProjects.filter((p: any) => {
    if (filterDifficulty === 'All') return true;
    return p.difficulty.toLowerCase() === filterDifficulty.toLowerCase();
  });

  if (isLoadingRoadmap && !activeRoadmap) {
    return (
      <div className="py-24 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-brandPrimary border-t-transparent animate-spin rounded-full" />
        <p className="text-sm text-gray-400 font-semibold tracking-wider uppercase animate-pulse">Loading Projects...</p>
      </div>
    );
  }

  if (!activeRoadmap) {
    return (
      <div className="py-16 text-center max-w-md mx-auto space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 mx-auto">
          <Lock size={28} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white mb-2">No Active Projects</h2>
          <p className="text-xs text-gray-400">
            We curate custom milestone projects based on your active career pathway. Please upload a resume or select a path to begin.
          </p>
        </div>
        <Link href="/resume" className="inline-flex px-5 py-3 rounded-xl bg-brandPrimary text-xs font-semibold text-white shadow-glow-primary hover:opacity-90 transition-all">
          Generate Pathway
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <span className="px-2.5 py-1 rounded-full bg-brandSecondary/10 border border-brandSecondary/20 text-[10px] font-bold text-brandSecondary uppercase tracking-widest">
            Project Hub
          </span>
          <h1 className="text-2xl font-bold text-white mt-3 mb-1">Recommended Projects</h1>
          <p className="text-sm text-gray-400">Build these projects to reinforce concepts and construct a robust hackathon-grade portfolio.</p>
        </div>

        {/* Filter chips */}
        <div className="flex space-x-1 p-1 bg-white/5 border border-white/10 rounded-xl w-fit text-xs font-semibold">
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
            <button
              key={diff}
              onClick={() => setFilterDifficulty(diff as any)}
              className={`px-3.5 py-1.5 rounded-lg transition-all ${
                filterDifficulty === diff 
                  ? 'bg-gradient-to-r from-brandPrimary/20 to-brandSecondary/20 text-white border border-brandPrimary/20' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((proj: any, idx: number) => (
            <div 
              key={idx}
              className="glass-panel p-6 rounded-3xl flex flex-col justify-between space-y-6 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brandPrimary/5 blur-xl pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[9px] text-brandPrimary font-semibold uppercase tracking-wider block">Phase {proj.phaseNumber} Milestone</span>
                    <h3 className="font-bold text-base text-white mt-1">{proj.name}</h3>
                  </div>

                  <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase ${
                    proj.difficulty === 'Beginner' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    proj.difficulty === 'Intermediate' ? 'bg-brandPrimary/10 text-brandPrimary border border-brandPrimary/20' :
                    'bg-brandSecondary/10 text-brandSecondary border border-brandSecondary/20'
                  }`}>
                    {proj.difficulty}
                  </span>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed">{proj.description}</p>

                {/* Tech stack */}
                <div className="space-y-1.5">
                  <span className="text-[9px] text-gray-500 uppercase font-semibold">Suggested Tech Stack</span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack?.map((t: string) => (
                      <span key={t} className="px-2 py-0.5 bg-white/5 border border-white/5 text-[10px] text-gray-300 rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Outcomes */}
                {proj.outcomes?.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-gray-500 uppercase font-semibold">Learning Outcomes</span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.outcomes?.map((o: string) => (
                        <span key={o} className="px-2 py-0.5 bg-brandAccent/10 text-[9px] text-brandAccent font-semibold rounded">
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom stats and link */}
              <div className="border-t border-white/5 pt-4 flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-4">
                  <span className="flex items-center text-[10px] font-medium">
                    <Clock size={12} className="mr-1 text-gray-500" />
                    Pacing: {proj.estimatedTime}
                  </span>
                </div>

                {proj.githubInspiration && (
                  <a 
                    href={`https://github.com/search?q=${encodeURIComponent(proj.githubInspiration)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-[10px] font-semibold text-brandPrimary hover:text-brandSecondary transition-all"
                  >
                    <Github size={12} className="mr-1" />
                    GitHub Inspiration
                    <ExternalLink size={10} className="ml-1 text-gray-500" />
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="py-12 border border-dashed border-white/10 rounded-2xl p-6 text-center text-gray-400 text-xs">
          No project cards fit this difficulty level filter.
        </div>
      )}
    </div>
  );
}
