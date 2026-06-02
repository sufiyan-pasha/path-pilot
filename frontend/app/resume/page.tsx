'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  UploadCloud, 
  FileText, 
  Check, 
  ChevronRight, 
  UserCheck, 
  Map, 
  HelpCircle,
  Briefcase,
  AlertCircle,
  Cpu,
  GraduationCap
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

export default function ResumePage() {
  const router = useRouter();
  const { 
    latestAnalysis, 
    uploadResume, 
    generateRoadmap, 
    generateFresherRoadmap,
    fetchLatestAnalysis,
    isLoadingAnalysis,
    isLoadingRoadmap 
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<'upload' | 'fresher'>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  
  // Fresher Form State
  const [fresherDomain, setFresherDomain] = useState(availableDomains[0]);
  const [interestsInput, setInterestsInput] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [availableTime, setAvailableTime] = useState('10 hours/week');
  const [learningStyle, setLearningStyle] = useState('Practical / Hands-on');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchLatestAnalysis();
  }, [fetchLatestAnalysis]);

  // File Drag & Drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    const validTypes = ['application/pdf', 'text/plain'];
    if (!validTypes.includes(selectedFile.type) && !selectedFile.name.endsWith('.txt')) {
      setUploadError('Only PDF and TXT resume files are supported.');
      setFile(null);
      return;
    }
    if (selectedFile.size > 5 * 1024 * 1024) {
      setUploadError('Resume files must be less than 5MB.');
      setFile(null);
      return;
    }
    setUploadError(null);
    setFile(selectedFile);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    try {
      await uploadResume(file);
      setFile(null);
    } catch (err: any) {
      setUploadError(err.response?.data?.message || 'Failed to upload and parse resume.');
    }
  };

  // Fresher Form Handlers
  const addInterest = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && interestsInput.trim()) {
      e.preventDefault();
      if (!interests.includes(interestsInput.trim())) {
        setInterests([...interests, interestsInput.trim()]);
      }
      setInterestsInput('');
    }
  };

  const removeInterest = (itemToRemove: string) => {
    setInterests(interests.filter(i => i !== itemToRemove));
  };

  const handleFresherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (interests.length === 0) {
      setUploadError('Please add at least one interest area.');
      return;
    }
    setUploadError(null);
    try {
      await generateFresherRoadmap(fresherDomain, interests, availableTime, learningStyle);
      router.push('/roadmap');
    } catch (err: any) {
      setUploadError('Failed to generate fresher roadmap.');
    }
  };

  // Trigger roadmap generation based on recommended domains
  const handleSelectDomain = async (domain: string) => {
    try {
      await generateRoadmap(domain);
      router.push('/roadmap');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Resume Analyzer & Pathway Navigator</h1>
        <p className="text-sm text-gray-400">Discover career paths, review profile analytics, and generate learning curricula.</p>
      </div>

      {/* Toggles */}
      <div className="flex space-x-1 p-1 bg-white/5 border border-white/10 rounded-xl w-fit">
        <button
          onClick={() => { setActiveTab('upload'); setUploadError(null); }}
          className={`flex items-center px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'upload' ? 'bg-gradient-to-r from-brandPrimary/20 to-brandSecondary/20 text-white border border-brandPrimary/30 shadow-sm' : 'text-gray-400 hover:text-white'
          }`}
        >
          <UploadCloud size={14} className="mr-1.5" />
          Upload Resume Mode
        </button>
        <button
          onClick={() => { setActiveTab('fresher'); setUploadError(null); }}
          className={`flex items-center px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
            activeTab === 'fresher' ? 'bg-gradient-to-r from-brandPrimary/20 to-brandSecondary/20 text-white border border-brandPrimary/30 shadow-sm' : 'text-gray-400 hover:text-white'
          }`}
        >
          <GraduationCap size={14} className="mr-1.5" />
          Beginner / Fresher Mode
        </button>
      </div>

      {/* Global Error Banner */}
      {uploadError && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium flex items-center">
          <AlertCircle size={14} className="mr-2 shrink-0" />
          {uploadError}
        </div>
      )}

      {/* Form Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Inputs (Left double columns) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-brandPrimary/5 blur-xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {activeTab === 'upload' ? (
                // 1. Upload Form
                <motion.div
                  key="uploadForm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">Resume Dropzone</h3>
                    <p className="text-xs text-gray-400">Supported formats: PDF and plain text TXT files up to 5MB.</p>
                  </div>

                  <form onSubmit={handleUploadSubmit} className="space-y-4">
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={triggerFileSelect}
                      className={`
                        border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all
                        ${dragActive ? 'border-brandPrimary bg-brandPrimary/10 shadow-glow-primary/10' : 'border-white/10 hover:border-brandPrimary/50 bg-white/5'}
                      `}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        className="hidden"
                        accept=".pdf,.txt"
                        onChange={handleChange}
                      />
                      
                      <div className="w-12 h-12 rounded-full bg-brandPrimary/10 flex items-center justify-center text-brandPrimary mb-4">
                        <UploadCloud size={24} />
                      </div>
                      
                      {file ? (
                        <div className="text-center">
                          <p className="text-xs font-bold text-white flex items-center justify-center">
                            <FileText size={14} className="mr-1.5 text-brandAccent" />
                            {file.name}
                          </p>
                          <p className="text-[10px] text-gray-500 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <p className="text-xs font-bold text-white">Drag & drop resume here, or <span className="text-brandPrimary hover:underline">browse files</span></p>
                          <p className="text-[10px] text-gray-500 mt-1">Files are analyzed in-memory and protected.</p>
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={!file || isLoadingAnalysis}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brandPrimary to-brandSecondary font-semibold text-xs text-white shadow-glow-primary flex items-center justify-center transition-all disabled:opacity-50"
                    >
                      {isLoadingAnalysis ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full mr-2" />
                          Analyzing Profile Contents...
                        </>
                      ) : (
                        <>
                          Analyze Resume & Recommend Fit
                          <ChevronRight size={16} className="ml-1" />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              ) : (
                // 2. Fresher Form
                <motion.div
                  key="fresherForm"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div>
                    <h3 className="text-base font-bold text-white mb-1">Beginner Mode Preferences</h3>
                    <p className="text-xs text-gray-400">Tell Gemini your interests and pacing constraints to generate a customized roadmap.</p>
                  </div>

                  <form onSubmit={handleFresherSubmit} className="space-y-4">
                    {/* Domain */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Target Domain</label>
                      <select
                        value={fresherDomain}
                        onChange={(e) => setFresherDomain(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brandPrimary transition-all"
                      >
                        {availableDomains.map(d => (
                          <option key={d} value={d} className="bg-cardBg">{d}</option>
                        ))}
                      </select>
                    </div>

                    {/* Interests tag inputs */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Interests / Focus (Press Enter to add)</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={interestsInput}
                          onChange={(e) => setInterestsInput(e.target.value)}
                          onKeyDown={addInterest}
                          placeholder="e.g. JavaScript, Python, Web Apps, Robotics"
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brandPrimary transition-all"
                        />
                      </div>
                      
                      {interests.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {interests.map(item => (
                            <span 
                              key={item}
                              onClick={() => removeInterest(item)}
                              className="px-2.5 py-1 bg-brandPrimary/10 border border-brandPrimary/20 text-brandPrimary rounded-lg text-[10px] font-semibold flex items-center cursor-pointer hover:bg-red-500/10 hover:border-red-500/20 hover:text-red-400 transition-all"
                            >
                              {item} <span className="ml-1 text-[8px]">x</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Time Pacing */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Available Study Time</label>
                      <select
                        value={availableTime}
                        onChange={(e) => setAvailableTime(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brandPrimary transition-all"
                      >
                        <option value="5 hours/week" className="bg-cardBg">Light (5 hours/week)</option>
                        <option value="10 hours/week" className="bg-cardBg">Standard (10 hours/week)</option>
                        <option value="20 hours/week" className="bg-cardBg">Intense (20 hours/week)</option>
                        <option value="40 hours/week" className="bg-cardBg">Bootcamp (40 hours/week)</option>
                      </select>
                    </div>

                    {/* Learning Style */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">Learning Style</label>
                      <select
                        value={learningStyle}
                        onChange={(e) => setLearningStyle(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-brandPrimary transition-all"
                      >
                        <option value="Practical / Hands-on" className="bg-cardBg">Practical / Project-based (Hands-on)</option>
                        <option value="Visual / Video courses" className="bg-cardBg">Visual (Video playlists & diagrams)</option>
                        <option value="Theoretical / Read manuals" className="bg-cardBg">Theoretical (Textbooks & deep reference docs)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoadingRoadmap || interests.length === 0}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-brandPrimary to-brandSecondary font-semibold text-xs text-white shadow-glow-primary flex items-center justify-center transition-all disabled:opacity-50"
                    >
                      {isLoadingRoadmap ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent animate-spin rounded-full mr-2" />
                          Creating Beginner Roadmap...
                        </>
                      ) : (
                        <>
                          Generate Beginner Roadmap
                          <Map size={16} className="ml-1" />
                        </>
                      )}
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Fit Recommendations (shown only when latestAnalysis exists and on Upload tab) */}
          {latestAnalysis && activeTab === 'upload' && (
            <div className="glass-panel p-6 rounded-3xl space-y-6">
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-base font-bold text-white">Matching Career Pathways</h3>
                <p className="text-xs text-gray-400">Gemini matched your profile with the following recommended paths. Choose one to generate your syllabus.</p>
              </div>

              <div className="space-y-4">
                {latestAnalysis.recommendedDomains?.map((rec: any) => (
                  <div key={rec.domain} className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-brandPrimary/35 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-2 max-w-lg">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm text-white">{rec.domain}</span>
                        <span className="px-2 py-0.5 rounded-full bg-brandAccent/10 text-[9px] font-semibold text-brandAccent border border-brandAccent/20">
                          {rec.matchPercentage}% Match
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed">{rec.reason}</p>
                      
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-gray-500 font-medium">
                        <span>Pacing: {rec.estimatedPrepTime}</span>
                        <span>Demand: {rec.demandLevel}</span>
                        <span>Difficulty: {rec.difficultyLevel}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleSelectDomain(rec.domain)}
                      disabled={isLoadingRoadmap}
                      className="px-4 py-2.5 rounded-xl bg-brandPrimary text-xs font-semibold text-white shadow-glow-primary hover:opacity-90 transition-all shrink-0 flex items-center justify-center"
                    >
                      {isLoadingRoadmap ? (
                        <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                      ) : (
                        <>
                          Build Roadmap
                          <ChevronRight size={14} className="ml-1" />
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Profile Summaries (Right Column - shown only when latestAnalysis exists and on Upload tab) */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl space-y-6">
            <h3 className="text-base font-bold text-white border-b border-white/5 pb-3">AI Parsed Insights</h3>
            
            {latestAnalysis ? (
              <div className="space-y-5">
                {/* Skills */}
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Extracted Skills</span>
                  <div className="flex flex-wrap gap-1.5">
                    {latestAnalysis.parsedData?.skills?.map((s: string) => (
                      <span key={s} className="px-2 py-0.5 bg-white/5 border border-white/5 text-[10px] text-gray-300 rounded">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tools */}
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Software & Tools</span>
                  <div className="flex flex-wrap gap-1.5">
                    {latestAnalysis.parsedData?.tools?.map((t: string) => (
                      <span key={t} className="px-2 py-0.5 bg-brandAccent/10 text-[10px] text-brandAccent rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Strengths */}
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Identified Strengths</span>
                  <ul className="space-y-1">
                    {latestAnalysis.parsedData?.strengths?.map((str: string) => (
                      <li key={str} className="text-xs text-gray-300 flex items-start">
                        <Check size={14} className="text-emerald-400 mr-2 shrink-0 mt-0.5" />
                        {str}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses / Gaps */}
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider block">Areas for Development</span>
                  <ul className="space-y-1">
                    {latestAnalysis.parsedData?.weaknesses?.map((w: string) => (
                      <li key={w} className="text-xs text-gray-400 flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 mr-2 shrink-0 mt-1.5" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-gray-500 text-xs">
                No analysis data available. Please upload a resume to extract profile parameters.
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
