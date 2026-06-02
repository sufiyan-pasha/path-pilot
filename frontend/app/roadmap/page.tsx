'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Circle, 
  BookOpen, 
  ExternalLink, 
  HelpCircle, 
  Award, 
  Play, 
  Users, 
  Briefcase,
  ChevronDown,
  ChevronUp,
  MapPin,
  Lock,
  ListTodo
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function RoadmapPage() {
  const { activeRoadmap, fetchActiveRoadmap, updateRoadmapProgress, isLoadingRoadmap } = useAppStore();
  const [expandedSkills, setExpandedSkills] = useState<string[]>([]);
  const [expandedPhases, setExpandedPhases] = useState<number[]>([1]); // Default expand phase 1

  useEffect(() => {
    fetchActiveRoadmap();
  }, [fetchActiveRoadmap]);

  const toggleSkillExpand = (skillName: string) => {
    if (expandedSkills.includes(skillName)) {
      setExpandedSkills(expandedSkills.filter(s => s !== skillName));
    } else {
      setExpandedSkills([...expandedSkills, skillName]);
    }
  };

  const togglePhaseExpand = (phaseNum: number) => {
    if (expandedPhases.includes(phaseNum)) {
      setExpandedPhases(expandedPhases.filter(p => p !== phaseNum));
    } else {
      setExpandedPhases([...expandedPhases, phaseNum]);
    }
  };

  // Progress update handlers
  const handleToggleSkill = async (skillName: string) => {
    if (!activeRoadmap) return;
    
    let completedSkills = [...(activeRoadmap.progress?.completedSkills || [])];
    if (completedSkills.includes(skillName)) {
      completedSkills = completedSkills.filter(s => s !== skillName);
    } else {
      completedSkills.push(skillName);
    }

    // Auto-calculate completed phases
    const completedPhases = [...(activeRoadmap.progress?.completedPhases || [])];
    activeRoadmap.phases.forEach((phase: any) => {
      const phaseSkills = phase.skills.map((s: any) => s.name);
      const allDone = phaseSkills.every((s: string) => completedSkills.includes(s));
      
      if (allDone && !completedPhases.includes(phase.phaseNumber)) {
        completedPhases.push(phase.phaseNumber);
      } else if (!allDone && completedPhases.includes(phase.phaseNumber)) {
        const idx = completedPhases.indexOf(phase.phaseNumber);
        completedPhases.splice(idx, 1);
      }
    });

    await updateRoadmapProgress(completedPhases, completedSkills);
  };

  const handleTogglePhase = async (phase: any) => {
    if (!activeRoadmap) return;

    const phaseNum = phase.phaseNumber;
    const phaseSkills = phase.skills.map((s: any) => s.name);
    
    let completedSkills = [...(activeRoadmap.progress?.completedSkills || [])];
    let completedPhases = [...(activeRoadmap.progress?.completedPhases || [])];

    const isPhaseDone = completedPhases.includes(phaseNum);

    if (isPhaseDone) {
      // Uncheck phase and all its skills
      completedPhases = completedPhases.filter(p => p !== phaseNum);
      completedSkills = completedSkills.filter(s => !phaseSkills.includes(s));
    } else {
      // Check phase and all its skills
      completedPhases.push(phaseNum);
      phaseSkills.forEach((s: string) => {
        if (!completedSkills.includes(s)) completedSkills.push(s);
      });
    }

    await updateRoadmapProgress(completedPhases, completedSkills);
  };

  if (isLoadingRoadmap && !activeRoadmap) {
    return (
      <div className="py-24 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-brandPrimary border-t-transparent animate-spin rounded-full" />
        <p className="text-sm text-gray-400 font-semibold tracking-wider uppercase animate-pulse">Loading Custom Roadmap...</p>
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
          <h2 className="text-xl font-bold text-white mb-2">No Active Roadmap Found</h2>
          <p className="text-xs text-gray-400">
            You must first upload a resume to receive AI fit recommendations, or trigger the Fresher Mode onboarding.
          </p>
        </div>
        <Link href="/resume" className="inline-flex px-5 py-3 rounded-xl bg-brandPrimary text-xs font-semibold text-white shadow-glow-primary hover:opacity-90 transition-all">
          Build Custom Pathway
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <span className="px-2.5 py-1 rounded-full bg-brandPrimary/10 border border-brandPrimary/20 text-[10px] font-bold text-brandPrimary uppercase tracking-widest">
            {activeRoadmap.isFresherMode ? 'Fresher Mode' : 'Standard Fit Pathway'}
          </span>
          <h1 className="text-2xl font-bold text-white mt-3 mb-1">Career Roadmap: {activeRoadmap.domain}</h1>
          <p className="text-xs text-gray-400">Complete curriculum curated by Gemini AI based on your experience profiles.</p>
        </div>

        {/* Quick info */}
        {activeRoadmap.isFresherMode && activeRoadmap.preferences && (
          <div className="flex flex-wrap gap-4 text-xs font-semibold text-gray-400">
            <div>
              <span className="text-[10px] text-gray-500 block">AVAILABLE COMMITMENT</span>
              <span className="text-white text-xs">{activeRoadmap.preferences.availableTime}</span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block">LEARNING STYLE</span>
              <span className="text-brandAccent text-xs">{activeRoadmap.preferences.learningStyle}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main timeline */}
      <div className="space-y-8 relative before:absolute before:inset-y-0 before:left-8 before:w-0.5 before:bg-white/5">
        {activeRoadmap.phases.map((phase: any, phaseIdx: number) => {
          const isPhaseExpanded = expandedPhases.includes(phase.phaseNumber);
          const isPhaseCompleted = activeRoadmap.progress?.completedPhases?.includes(phase.phaseNumber);
          
          return (
            <div key={phase.phaseNumber} className="relative pl-16">
              
              {/* Vertical timeline node indicator */}
              <div 
                onClick={() => handleTogglePhase(phase)}
                className={`
                  absolute left-4 top-1 -translate-x-1/2 w-8 h-8 rounded-full border flex items-center justify-center cursor-pointer transition-all z-10
                  ${isPhaseCompleted 
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-glow-primary' 
                    : 'bg-cardBg border-white/10 text-gray-400 hover:border-brandPrimary hover:text-white'
                  }
                `}
              >
                {isPhaseCompleted ? <CheckCircle size={16} /> : <span className="text-xs font-bold">{phase.phaseNumber}</span>}
              </div>

              {/* Phase Card */}
              <div className="glass-panel rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] text-brandPrimary font-semibold uppercase tracking-wider block">Phase {phase.phaseNumber}</span>
                    <h3 className="text-base font-bold text-white">{phase.title}</h3>
                  </div>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => handleTogglePhase(phase)}
                      className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all ${
                        isPhaseCompleted 
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                          : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                      }`}
                    >
                      {isPhaseCompleted ? 'Completed' : 'Mark Phase Done'}
                    </button>
                    
                    <button 
                      onClick={() => togglePhaseExpand(phase.phaseNumber)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                    >
                      {isPhaseExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed border-b border-white/5 pb-4">{phase.description}</p>

                {isPhaseExpanded && (
                  <div className="space-y-6 pt-2">
                    
                    {/* Skills node checklist */}
                    <div className="space-y-4">
                      <h4 className="text-xs font-bold text-white flex items-center">
                        <ListTodo size={14} className="text-brandPrimary mr-2" />
                        Curriculum Skills & Concept Ecosystems
                      </h4>
                      
                      <div className="space-y-3">
                        {phase.skills?.map((skill: any) => {
                          const isSkillCompleted = activeRoadmap.progress?.completedSkills?.includes(skill.name);
                          const isSkillExpanded = expandedSkills.includes(skill.name);
                          
                          return (
                            <div 
                              key={skill.name}
                              className={`
                                border rounded-2xl p-4 transition-all
                                ${isSkillCompleted ? 'bg-emerald-500/[0.02] border-emerald-500/15' : 'bg-white/5 border-white/5'}
                              `}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleToggleSkill(skill.name)}>
                                  <button className={`text-sm transition-colors ${isSkillCompleted ? 'text-emerald-400' : 'text-gray-500 hover:text-white'}`}>
                                    {isSkillCompleted ? <CheckCircle size={18} /> : <Circle size={18} />}
                                  </button>
                                  <span className={`text-xs font-bold ${isSkillCompleted ? 'text-gray-300 line-through' : 'text-white'}`}>
                                    {skill.name}
                                  </span>
                                </div>

                                <button
                                  onClick={() => toggleSkillExpand(skill.name)}
                                  className="text-[10px] font-bold text-brandPrimary hover:text-brandSecondary flex items-center"
                                >
                                  {isSkillExpanded ? 'Hide Resources' : 'Show Ecosystem'}
                                  {isSkillExpanded ? <ChevronUp size={12} className="ml-1" /> : <ChevronDown size={12} className="ml-1" />}
                                </button>
                              </div>

                              {/* 7 Item Ecosystem details */}
                              {isSkillExpanded && (
                                <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-4">
                                  {/* Left panel: Platforms & Playlists */}
                                  <div className="space-y-3">
                                    {/* 1. Best learning website */}
                                    <div className="space-y-1">
                                      <span className="text-[9px] text-gray-500 uppercase font-semibold">1. Primary Learning Hub</span>
                                      <div className="flex flex-wrap gap-2">
                                        {skill.websites?.map((w: string) => (
                                          <span key={w} className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-white flex items-center border border-white/5">
                                            <BookOpen size={10} className="mr-1 text-brandPrimary" /> {w}
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    {/* 2. Documentation */}
                                    <div className="space-y-1">
                                      <span className="text-[9px] text-gray-500 uppercase font-semibold">2. Reference Documentation</span>
                                      <div className="flex flex-wrap gap-2">
                                        {skill.documentation?.map((d: string) => (
                                          <span key={d} className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-brandAccent flex items-center border border-white/5">
                                            <ExternalLink size={10} className="mr-1" /> {d}
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    {/* 3. Practice platform */}
                                    <div className="space-y-1">
                                      <span className="text-[9px] text-gray-500 uppercase font-semibold">3. Interactive Practice Platform</span>
                                      <div className="flex flex-wrap gap-2">
                                        {skill.practicePlatforms?.map((p: string) => (
                                          <span key={p} className="px-2 py-0.5 rounded bg-brandSecondary/10 text-[10px] text-brandSecondary flex items-center border border-brandSecondary/20 font-semibold">
                                            <Award size={10} className="mr-1" /> {p}
                                          </span>
                                        ))}
                                      </div>
                                    </div>
                                  </div>

                                  {/* Right Panel: Guides & Communities */}
                                  <div className="space-y-3">
                                    {/* 4. Beginner resource & 5. Advanced Resource */}
                                    <div className="grid grid-cols-2 gap-3">
                                      <div className="space-y-1">
                                        <span className="text-[9px] text-gray-500 uppercase font-semibold">4. Beginner Starter</span>
                                        <p className="text-[10px] text-gray-300 font-medium italic truncate">{skill.beginnerResource || 'Introductory syllabus guide'}</p>
                                      </div>
                                      <div className="space-y-1">
                                        <span className="text-[9px] text-gray-500 uppercase font-semibold">5. Advanced Guide</span>
                                        <p className="text-[10px] text-gray-300 font-medium italic truncate">{skill.advancedResource || 'Production reference docs'}</p>
                                      </div>
                                    </div>

                                    {/* 6. YouTube playlist */}
                                    <div className="space-y-1">
                                      <span className="text-[9px] text-gray-500 uppercase font-semibold">6. Video Class Course Playlists</span>
                                      <div className="flex flex-wrap gap-2">
                                        {skill.youtubePlaylists?.map((yt: string) => (
                                          <span key={yt} className="px-2 py-0.5 rounded bg-red-500/10 border border-red-500/20 text-[10px] text-red-400 flex items-center">
                                            <Play size={10} className="mr-1" /> {yt}
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    {/* 7. Community resource */}
                                    <div className="space-y-1">
                                      <span className="text-[9px] text-gray-500 uppercase font-semibold">7. Technical Q&A Community</span>
                                      <span className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-gray-400 flex items-center border border-white/5 w-fit">
                                        <Users size={10} className="mr-1" /> {skill.communityResource || 'Developer discussion forums'}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Phase Projects */}
                    <div className="space-y-4 pt-2">
                      <h4 className="text-xs font-bold text-white flex items-center">
                        <Briefcase size={14} className="text-brandSecondary mr-2" />
                        Practical Milestone Projects
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {phase.projects?.map((proj: any) => (
                          <div key={proj.name} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col justify-between space-y-4">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <h5 className="font-bold text-xs text-white">{proj.name}</h5>
                                <span className={`px-1.5 py-0.5 rounded text-[8px] font-semibold uppercase ${
                                  proj.difficulty === 'Beginner' ? 'bg-emerald-500/10 text-emerald-400' :
                                  proj.difficulty === 'Intermediate' ? 'bg-brandPrimary/10 text-brandPrimary' :
                                  'bg-brandSecondary/10 text-brandSecondary'
                                }`}>
                                  {proj.difficulty}
                                </span>
                              </div>
                              <p className="text-[11px] text-gray-400 leading-relaxed">{proj.description}</p>
                              <div className="flex flex-wrap gap-1">
                                {proj.techStack?.map((t: string) => (
                                  <span key={t} className="text-[8px] px-1.5 py-0.5 bg-white/5 text-gray-400 rounded">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="border-t border-white/5 pt-3 flex items-center justify-between text-[9px] text-gray-500">
                              <span>Outcomes: {proj.outcomes?.slice(0, 2).join(', ')}</span>
                              <span className="font-semibold text-brandAccent shrink-0">Commitment: {proj.estimatedTime}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Milestones & Interview Prep */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
                      {/* Milestones */}
                      <div className="space-y-3">
                        <h5 className="text-xs font-bold text-white">Target Checkpoints</h5>
                        <ul className="space-y-2">
                          {phase.milestones?.map((milestone: string, idx: number) => (
                            <li key={idx} className="text-xs text-gray-400 flex items-start">
                              <MapPin size={12} className="text-brandAccent mr-2 mt-0.5 shrink-0 animate-pulse" />
                              {milestone}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Interview prep plan */}
                      {phase.interviewPrepPlan && (
                        <div className="space-y-3 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                          <h5 className="text-xs font-bold text-white flex items-center">
                            <HelpCircle size={14} className="text-brandAccent mr-2" />
                            Interview Prep Plan
                          </h5>
                          <p className="text-[11px] text-gray-400 leading-relaxed">{phase.interviewPrepPlan}</p>
                        </div>
                      )}
                    </div>

                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
