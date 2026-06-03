import { create } from 'zustand';
import { ResumeService } from '../services/resume.service';
import { RoadmapService } from '../services/roadmap.service';
import { ChatService } from '../services/chat.service';
import { SkillsService } from '../services/skills.service';

interface AppState {
  latestAnalysis: any | null;
  activeRoadmap: any | null;
  chatMessages: any[];
  latestSkillReport: any | null;

  isLoadingAnalysis: boolean;
  isLoadingRoadmap: boolean;
  isLoadingChat: boolean;
  isLoadingSkills: boolean;

  // ✅ Per-feature error strings so pages can show meaningful messages
  analysisError: string | null;
  roadmapError: string | null;
  chatError: string | null;
  skillsError: string | null;

  fetchLatestAnalysis: () => Promise<void>;
  fetchActiveRoadmap: () => Promise<void>;
  fetchChatHistory: () => Promise<void>;
  fetchLatestSkillReport: () => Promise<void>;

  uploadResume: (file: File) => Promise<any>;
  generateRoadmap: (domain: string) => Promise<void>;
  generateFresherRoadmap: (
    domain: string,
    interests: string[],
    availableTime: string,
    learningStyle: string
  ) => Promise<void>;
  updateRoadmapProgress: (completedPhases: number[], completedSkills: string[]) => Promise<void>;
  sendChatMessage: (message: string) => Promise<void>;
  analyzeSkillsGap: (domain: string) => Promise<void>;

  clearErrors: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  latestAnalysis: null,
  activeRoadmap: null,
  chatMessages: [],
  latestSkillReport: null,

  isLoadingAnalysis: false,
  isLoadingRoadmap: false,
  isLoadingChat: false,
  isLoadingSkills: false,

  analysisError: null,
  roadmapError: null,
  chatError: null,
  skillsError: null,

  clearErrors: () =>
    set({ analysisError: null, roadmapError: null, chatError: null, skillsError: null }),

  // ─── Fetch helpers ──────────────────────────────────────────────────────────
  // All fetch functions catch errors gracefully and set an error string
  // instead of throwing, so pages never crash on load.

  fetchLatestAnalysis: async () => {
    set({ isLoadingAnalysis: true, analysisError: null });
    try {
      const data = await ResumeService.getLatestAnalysis();
      set({ latestAnalysis: data.analysis ?? null, isLoadingAnalysis: false });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to load resume analysis.';
      console.error('[STORE fetchLatestAnalysis]:', msg);
      set({ latestAnalysis: null, isLoadingAnalysis: false, analysisError: msg });
    }
  },

  fetchActiveRoadmap: async () => {
    set({ isLoadingRoadmap: true, roadmapError: null });
    try {
      const data = await RoadmapService.getActiveRoadmap();
      set({ activeRoadmap: data.roadmap ?? null, isLoadingRoadmap: false });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to load roadmap.';
      console.error('[STORE fetchActiveRoadmap]:', msg);
      set({ activeRoadmap: null, isLoadingRoadmap: false, roadmapError: msg });
    }
  },

  fetchChatHistory: async () => {
    set({ isLoadingChat: true, chatError: null });
    try {
      const data = await ChatService.getChatHistory();
      set({ chatMessages: data.messages ?? [], isLoadingChat: false });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to load chat history.';
      console.error('[STORE fetchChatHistory]:', msg);
      set({ chatMessages: [], isLoadingChat: false, chatError: msg });
    }
  },

  fetchLatestSkillReport: async () => {
    set({ isLoadingSkills: true, skillsError: null });
    try {
      const data = await SkillsService.getLatestReport();
      set({ latestSkillReport: data.report ?? null, isLoadingSkills: false });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to load skill report.';
      console.error('[STORE fetchLatestSkillReport]:', msg);
      set({ latestSkillReport: null, isLoadingSkills: false, skillsError: msg });
    }
  },

  // ─── Mutation actions ────────────────────────────────────────────────────────

  uploadResume: async (file: File) => {
    set({ isLoadingAnalysis: true, analysisError: null });
    try {
      const data = await ResumeService.uploadResume(file);
      set({ latestAnalysis: data.analysis, isLoadingAnalysis: false });
      return data.analysis;
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Resume upload failed.';
      set({ isLoadingAnalysis: false, analysisError: msg });
      throw err; // re-throw so the page can show its own inline error too
    }
  },

  generateRoadmap: async (domain: string) => {
    set({ isLoadingRoadmap: true, roadmapError: null });
    try {
      const data = await RoadmapService.generateRoadmap(domain);
      set({ activeRoadmap: data.roadmap, isLoadingRoadmap: false });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Roadmap generation failed.';
      set({ isLoadingRoadmap: false, roadmapError: msg });
      throw err;
    }
  },

  generateFresherRoadmap: async (domain, interests, availableTime, learningStyle) => {
    set({ isLoadingRoadmap: true, roadmapError: null });
    try {
      const data = await RoadmapService.generateFresherRoadmap(domain, interests, availableTime, learningStyle);
      set({ activeRoadmap: data.roadmap, isLoadingRoadmap: false });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Roadmap generation failed.';
      set({ isLoadingRoadmap: false, roadmapError: msg });
      throw err;
    }
  },

  updateRoadmapProgress: async (completedPhases, completedSkills) => {
    const roadmap = get().activeRoadmap;
    if (!roadmap) return;
    try {
      const data = await RoadmapService.updateProgress(roadmap._id, completedPhases, completedSkills);
      set({ activeRoadmap: data.roadmap });
    } catch (err: any) {
      console.error('[STORE updateRoadmapProgress]:', err?.message);
      // Non-critical — don't crash; just log
    }
  },

  sendChatMessage: async (message: string) => {
  console.log('[CHAT] Sending message:', message);
  set({ isLoadingChat: true, chatError: null });
  
  try {
    const data = await ChatService.sendMessage(message);
    console.log('[CHAT] Response received:', data);
    
    // CRITICAL FIX: Ensure messages is an array
    const messages = Array.isArray(data.messages) ? data.messages : [];
    set({ chatMessages: messages, isLoadingChat: false });
  } catch (err: any) {
    console.error('[CHAT] Error:', err);
    const msg = err?.response?.data?.message || err?.message || 'Failed to send message.';
    set({ isLoadingChat: false, chatError: msg });
    throw err;
  }
},
  analyzeSkillsGap: async (domain: string) => {
    set({ isLoadingSkills: true, skillsError: null });
    try {
      const data = await SkillsService.analyzeGap(domain);
      set({ latestSkillReport: data.report, isLoadingSkills: false });
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Skills gap analysis failed.';
      set({ isLoadingSkills: false, skillsError: msg });
      throw err;
    }
  }
}));
