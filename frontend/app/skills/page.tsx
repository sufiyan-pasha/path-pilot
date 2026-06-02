'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Award, 
  HelpCircle, 
  CheckSquare, 
  Square, 
  ChevronRight, 
  AlertTriangle, 
  AlertCircle, 
  Info,
  TrendingUp
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

const availableDomains = [
  'Full Stack Development',
  'Frontend Development',
  'Backend Development',
  'AI/ML Engineering',
  'Data Science & Analytics',
  'Cybersecurity',
  'Cloud DevOps Engineering',
  'Mobile App Development'
];

export default function SkillsPage() {
  const { latestSkillReport, analyzeSkillsGap, fetchLatestSkillReport, isLoadingSkills } = useAppStore();
  const [selectedDomain, setSelectedDomain] = useState(availableDomains[0]);
  const [checkedActions, setCheckedActions] = useState<string[]>([]);

  useEffect(() => {
    fetchLatestSkillReport();
  }, [fetchLatestSkillReport]);

  const handleRunAnalysis = async () => {
    try {
      await analyzeSkillsGap(selectedDomain);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleActionCheck = (actionText: string) => {
    if (checkedActions.includes(actionText)) {
      setCheckedActions(checkedActions.filter(a => a !== actionText));
    } else {
      setCheckedActions([...checkedActions, actionText]);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Skill Gap Analyzer</h1>
        <p className="text-sm text-gray-400">Evaluate your current qualifications against standard industry requirements and get a personalized study path.</p>
      </div>

      {/* Domain Selection Card */}
      <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-brandAccent/5 blur-xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row items-end gap-4">
          <div className="flex-1 space-y-2">
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Select Career Domain to Analyze</label>
            <select
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brandPrimary transition-all"
            >
              {availableDomains.map(d => (
                <option key={d} value={d} className="bg-cardBg">{d}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleRunAnalysis}
            disabled={isLoadingSkills}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-brandPrimary to-brandSecondary text-xs font-semibold text-white shadow-glow-primary hover:opacity-90 transition-all shrink-0 flex items-center justify-center"
          >
            {isLoadingSkills ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full mr-2" />
                Analyzing Skill Gaps...
              </>
            ) : (
              <>
                Assess Skill Gaps
                <Award size={14} className="ml-1.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Reports */}
      {latestSkillReport ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Detailed Skill Breakdown list (left) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div>
                <h3 className="text-base font-bold text-white">Target Domain: {latestSkillReport.domain}</h3>
                <p className="text-xs text-gray-400">Comparing profile skills against benchmark standards</p>
              </div>

              <div className="space-y-4">
                {latestSkillReport.gaps?.map((gap: any) => (
                  <div key={gap.skillName} className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                      <div className="flex items-center space-x-3">
                        <span className="font-bold text-sm text-white">{gap.skillName}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                          gap.currentStatus === 'missing' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                          gap.currentStatus === 'beginner' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                          'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        }`}>
                          {gap.currentStatus}
                        </span>
                      </div>
                      
                      <div className="text-[10px] text-gray-400">
                        Required Level: <span className="font-bold text-brandAccent">{gap.requiredLevel}</span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-300 leading-relaxed">{gap.gapDetails}</p>

                    {/* Action Checklist */}
                    <div className="space-y-2 pt-2">
                      <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Recommended Actions</span>
                      <div className="space-y-1.5">
                        {gap.actionSteps?.map((step: string) => {
                          const isDone = checkedActions.includes(step);
                          return (
                            <div 
                              key={step} 
                              onClick={() => toggleActionCheck(step)}
                              className="flex items-start text-xs text-gray-400 hover:text-white cursor-pointer select-none py-1"
                            >
                              <button className={`mr-2 shrink-0 mt-0.5 text-brandPrimary ${isDone ? 'text-brandAccent' : 'text-gray-500'}`}>
                                {isDone ? <CheckSquare size={14} /> : <Square size={14} />}
                              </button>
                              <span className={isDone ? 'line-through text-gray-500' : ''}>{step}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Analytics Summary card (right) */}
          <div className="space-y-6">
            
            {/* Analyzed Skills list */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <h3 className="text-base font-bold text-white border-b border-white/5 pb-3">Benchmark Skills Checked</h3>
              <div className="flex flex-wrap gap-1.5">
                {latestSkillReport.skillsAnalyzed?.map((s: string) => (
                  <span key={s} className="px-2.5 py-1 bg-brandPrimary/10 border border-brandPrimary/20 text-[10px] text-brandPrimary font-semibold rounded-lg">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Gap warnings */}
            <div className="glass-panel p-6 rounded-3xl bg-gradient-to-b from-[#180a0a] to-[#0f0707] border border-red-500/15 space-y-3">
              <div className="flex items-center space-x-2 text-red-400">
                <AlertTriangle size={18} />
                <h4 className="font-bold text-xs">Crucial Gaps Alert</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                We detected that you lack critical requirements in backend orchestration and cloud services. Be sure to check the suggested learning websites and official documentations under your Active Roadmap.
              </p>
            </div>

            {/* Action tracker */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <h3 className="text-base font-bold text-white">Your Action Tracker</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-400">Resolved Steps</span>
                  <span className="text-brandAccent">{checkedActions.length} Completed</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brandAccent rounded-full shadow-glow-accent" style={{ width: `${Math.min((checkedActions.length / 5) * 100, 100)}%` }} />
                </div>
                <p className="text-[10px] text-gray-500 leading-normal">
                  Mark off tasks from the action plans as you study to watch your progress fill up.
                </p>
              </div>
            </div>

          </div>

        </div>
      ) : (
        <div className="py-16 text-center max-w-md mx-auto space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 mx-auto">
            <TrendingUp size={28} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">No Skill Report Found</h2>
            <p className="text-xs text-gray-400">
              Run a skill gap assessment for your selected career domain to identify missing capabilities and get custom study guides.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
