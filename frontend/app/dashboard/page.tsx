'use client';
import { useAuthStore } from '@/store/useAuthStore';
import React, { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Map, 
  Award, 
  Briefcase, 
  MessageSquare, 
  ArrowRight, 
  TrendingUp, 
  BookOpen, 
  Clock, 
  CheckCircle,
  HelpCircle,
  Zap
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function Dashboard() {
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);
  const {
    latestAnalysis,
    activeRoadmap,
    latestSkillReport,
    fetchLatestAnalysis,
    fetchActiveRoadmap,
    fetchLatestSkillReport,
    isLoadingAnalysis,
    isLoadingRoadmap,
    isLoadingSkills
  } = useAppStore();

  useEffect(() => {
    fetchLatestAnalysis();
    fetchActiveRoadmap();
    fetchLatestSkillReport();
  }, [fetchLatestAnalysis, fetchActiveRoadmap, fetchLatestSkillReport]);

  const firstName = user?.name ? user.name.split(' ')[0] : 'Explorer';

  // Math variables for progress calculation
  const completedSkillsCount = activeRoadmap?.progress?.completedSkills?.length || 0;
  
  // Total skills in roadmap
  const totalSkillsCount = activeRoadmap?.phases?.reduce(
    (acc: number, phase: any) => acc + (phase.skills?.length || 0), 0
  ) || 1;
  const roadmapProgressPercentage = Math.round((completedSkillsCount / totalSkillsCount) * 100);

  // Sample analytics data
  const weeklyAnalytics = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 4.0 },
    { day: 'Wed', hours: 3.2 },
    { day: 'Thu', hours: 5.5 },
    { day: 'Fri', hours: 1.8 },
    { day: 'Sat', hours: 6.0 },
    { day: 'Sun', hours: 4.2 },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Welcome Hero Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-brandPrimary/20 bg-gradient-to-r from-brandPrimary/20 via-brandSecondary/10 to-brandAccent/5 p-6 lg:p-8"
      >
        <div className="absolute top-[-50%] right-[-10%] w-72 h-72 rounded-full bg-brandAccent/10 blur-[80px] pointer-events-none" />
        <div className="absolute bottom-[-50%] left-[-10%] w-72 h-72 rounded-full bg-brandPrimary/10 blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-2xl lg:text-3xl font-bold text-white mb-2">
            Welcome back, {firstName} 👋
          </h1>
          <p className="text-sm lg:text-base text-gray-300 mb-6">
            Ready to continue your AI-guided career journey today? You have a personalized pathway waiting.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link 
              href={activeRoadmap ? "/roadmap" : "/resume"} 
              className="px-4 py-2.5 rounded-xl bg-brandPrimary text-xs font-semibold text-white shadow-glow-primary hover:opacity-90 transition-all flex items-center"
            >
              <Zap size={14} className="mr-1.5" />
              {activeRoadmap ? "Resume Roadmap" : "Build Career Pathway"}
            </Link>
            <Link 
              href="/chat" 
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-white/10 transition-all flex items-center"
            >
              <MessageSquare size={14} className="mr-1.5" />
              Talk to Career Mentor
            </Link>
            
          </div>
        </div>
      </motion.div>

      {/* 2. Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Active Roadmap Progress */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block mb-1">Active Pathway</span>
            <span className="text-sm font-bold text-white block truncate max-w-[150px]">
              {activeRoadmap ? activeRoadmap.domain : 'None Selected'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-brandPrimary/10 border border-brandPrimary/20 flex items-center justify-center text-brandPrimary">
            <Map size={20} />
          </div>
        </div>

        {/* Progress Percent */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block mb-1">Weekly Study Time</span>
            <span className="text-base font-bold text-white block">
              27.2 Hrs <span className="text-xs text-brandAccent font-normal">(+15%)</span>
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-brandAccent/10 border border-brandAccent/20 flex items-center justify-center text-brandAccent">
            <Clock size={20} />
          </div>
        </div>

        {/* Extracted Skills */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block mb-1">Extracted Skills</span>
            <span className="text-base font-bold text-white block">
              {latestAnalysis?.parsedData?.skills?.length || 0} Skills
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-brandSecondary/10 border border-brandSecondary/20 flex items-center justify-center text-brandSecondary">
            <BookOpen size={20} />
          </div>
        </div>

        {/* Roadmap Milestones */}
        <div className="glass-panel p-5 rounded-2xl flex items-center justify-between">
          <div>
            <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest block mb-1">Completed Tasks</span>
            <span className="text-base font-bold text-white block">
              {completedSkillsCount} of {activeRoadmap ? totalSkillsCount : 0}
            </span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
            <CheckCircle size={20} />
          </div>
        </div>
      </div>

      {/* Main Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Double Columns */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* 3. Resume Analysis Summary / 4. Recommended Domains */}
          <div className="glass-panel p-6 rounded-3xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Career Fit Recommendations</h3>
                <p className="text-xs text-gray-400">Top career paths analyzed from your profile</p>
              </div>
              <Link href="/resume" className="text-xs font-semibold text-brandPrimary hover:text-brandSecondary transition-all flex items-center">
                Analyze Profile <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>

            {isLoadingAnalysis ? (
              <div className="py-12 flex flex-col items-center justify-center space-y-3">
                <div className="w-8 h-8 rounded-full border-2 border-brandPrimary border-t-transparent animate-spin" />
                <p className="text-xs text-gray-400 font-medium">Fetching profile fits...</p>
              </div>
            ) : latestAnalysis ? (
              <div className="space-y-4">
                {latestAnalysis.recommendedDomains?.slice(0, 3).map((rec: any, idx: number) => (
                  <div key={rec.domain} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-brandPrimary/35 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 max-w-md">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-sm text-white">{rec.domain}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-brandAccent/10 text-[10px] font-semibold text-brandAccent border border-brandAccent/20">
                          {rec.matchPercentage}% Match
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{rec.reason}</p>
                    </div>
                    <div className="flex sm:flex-col items-start sm:items-end justify-between sm:justify-center shrink-0 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                      <span className="text-[10px] text-gray-500 uppercase font-semibold">Salary Potential</span>
                      <span className="text-xs font-bold text-emerald-400">{rec.salaryPotential}</span>
                      <span className="text-[9px] text-gray-400 mt-0.5 font-medium">{rec.demandLevel} Demand</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 text-center">
                <FileText size={40} className="text-gray-500 mb-4" />
                <h4 className="font-bold text-sm text-white mb-1">No Profile Analysis Found</h4>
                <p className="text-xs text-gray-400 max-w-sm mb-6">
                  Upload your resume to let Gemini AI analyze your qualifications or start directly with Fresher Mode.
                </p>
                <div className="flex space-x-3">
                  <Link href="/resume" className="px-4 py-2 rounded-xl bg-brandPrimary text-xs font-semibold text-white shadow-glow-primary">
                    Upload Resume
                  </Link>
                  <Link href="/resume?mode=fresher" className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-white hover:bg-white/10">
                    I'm a Beginner
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 5. Active Roadmap Timeline preview */}
          {activeRoadmap && (
            <div className="glass-panel p-6 rounded-3xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Active Roadmap: {activeRoadmap.domain}</h3>
                  <p className="text-xs text-gray-400">Current milestone checklist and resources</p>
                </div>
                <Link href="/roadmap" className="text-xs font-semibold text-brandPrimary hover:text-brandSecondary transition-all flex items-center">
                  Full Timeline <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>

              {/* Progress bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-400">Total Completion</span>
                  <span className="text-brandPrimary">{roadmapProgressPercentage}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-brandPrimary to-brandSecondary rounded-full shadow-glow-primary" style={{ width: `${roadmapProgressPercentage}%` }} />
                </div>
              </div>

              {/* Show next phase */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <div>
                  <span className="text-[10px] bg-brandPrimary/10 border border-brandPrimary/20 text-brandPrimary rounded-full px-2 py-0.5 font-bold uppercase">
                    Phase {activeRoadmap.phases[0]?.phaseNumber || 1}
                  </span>
                  <h4 className="font-bold text-sm text-white mt-2">{activeRoadmap.phases[0]?.title}</h4>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{activeRoadmap.phases[0]?.description}</p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block">Core Skills To Master</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeRoadmap.phases[0]?.skills?.map((skill: any) => (
                      <div key={skill.name} className="flex items-center space-x-2 text-xs text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-brandAccent" />
                        <span className="truncate">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 10. Learning Analytics Charts */}
          <div className="glass-panel p-6 rounded-3xl space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white">Learning Analytics</h3>
              <p className="text-xs text-gray-400">Daily study times tracked this week</p>
            </div>
            
            {/* Visual Bar Charts */}
            <div className="flex items-end justify-between h-40 pt-4 px-2">
              {weeklyAnalytics.map((item) => (
                <div key={item.day} className="flex flex-col items-center space-y-2 w-8">
                  {/* Hours tooltips */}
                  <span className="text-[10px] font-bold text-gray-400">{item.hours}h</span>
                  {/* Bar */}
                  <div 
                    className="w-4 rounded-t-md bg-gradient-to-t from-brandPrimary to-brandAccent shadow-glow-primary/20 hover:opacity-80 transition-all cursor-pointer"
                    style={{ height: `${(item.hours / 8) * 100}px` }}
                  />
                  <span className="text-[10px] text-gray-500 font-semibold uppercase">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Column */}
        <div className="space-y-6">
          
          {/* 6. AI Suggestions */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-white">Quick Actions</h3>
            <div className="space-y-2">
              <Link href="/resume" className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brandPrimary/35 hover:bg-white/10 transition-all text-xs font-semibold text-white">
                <div className="flex items-center">
                  <FileText size={16} className="text-brandPrimary mr-3" />
                  Analyze New Resume
                </div>
                <ArrowRight size={14} className="text-gray-500" />
              </Link>
              <Link href="/chat" className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brandSecondary/35 hover:bg-white/10 transition-all text-xs font-semibold text-white">
                <div className="flex items-center">
                  <MessageSquare size={16} className="text-brandSecondary mr-3" />
                  Ask Resume Advice
                </div>
                <ArrowRight size={14} className="text-gray-500" />
              </Link>
              <Link href="/skills" className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brandAccent/35 hover:bg-white/10 transition-all text-xs font-semibold text-white">
                <div className="flex items-center">
                  <Award size={16} className="text-brandAccent mr-3" />
                  Check Skills Gaps
                </div>
                <ArrowRight size={14} className="text-gray-500" />
              </Link>
            </div>
          </div>

          {/* 8. Skill Report alerts snippet */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Skills Focus</h3>
              <Link href="/skills" className="text-[10px] font-bold text-brandPrimary hover:text-brandSecondary">View All</Link>
            </div>

            {isLoadingSkills ? (
              <div className="py-6 flex items-center justify-center">
                <div className="w-5 h-5 border border-brandPrimary border-t-transparent animate-spin rounded-full" />
              </div>
            ) : latestSkillReport?.gaps?.length ? (
              <div className="space-y-3">
                {latestSkillReport.gaps.slice(0, 3).map((gap: any) => (
                  <div key={gap.skillName} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-white">{gap.skillName}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                        gap.currentStatus === 'missing' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                        gap.currentStatus === 'beginner' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                        'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                      }`}>
                        {gap.currentStatus}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 truncate">{gap.gapDetails}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-gray-500">No skill gaps analyzed yet. Please complete a career fit roadmap to trigger gap analyzer.</p>
            )}
          </div>

          {/* 9. Recommended Projects snippet */}
          {activeRoadmap && (
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white">Active Projects</h3>
                <Link href="/projects" className="text-[10px] font-bold text-brandPrimary hover:text-brandSecondary">All Projects</Link>
              </div>

              <div className="space-y-3">
                {activeRoadmap.phases[0]?.projects?.slice(0, 2).map((proj: any) => (
                  <div key={proj.name} className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brandPrimary/35 transition-all space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-white truncate max-w-[120px]">{proj.name}</h4>
                      <span className="px-1.5 py-0.5 rounded text-[8px] bg-brandPrimary/10 text-brandPrimary font-semibold">
                        {proj.difficulty}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-400 leading-normal line-clamp-2">{proj.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {proj.techStack?.slice(0, 3).map((t: string) => (
                        <span key={t} className="text-[8px] px-1.5 py-0.5 bg-white/5 text-gray-400 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Recent Chats mentor snippet */}
          <div className="glass-panel p-6 rounded-3xl bg-gradient-to-b from-[#101026] to-[#0a0a14] border border-brandSecondary/25 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-brandSecondary/10 blur-xl pointer-events-none" />
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brandSecondary to-brandAccent flex items-center justify-center text-white font-bold text-xs">
                M
              </div>
              <div>
                <h4 className="font-bold text-xs text-white">AI Mentor Suggestions</h4>
                <p className="text-[9px] text-gray-500">Ask career questions instantly</p>
              </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              "Need help drafting bullet points for your next full-stack project or preparing for typical react hooks interview questions?"
            </p>
            <Link href="/chat" className="w-full py-2.5 px-4 rounded-xl bg-brandSecondary hover:opacity-90 font-semibold text-xs text-white flex items-center justify-center transition-all">
              Chat Now
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
