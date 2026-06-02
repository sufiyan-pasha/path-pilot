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

  fetchLatestAnalysis: () => Promise<void>;
  fetchActiveRoadmap: () => Promise<void>;
  fetchChatHistory: () => Promise<void>;
  fetchLatestSkillReport: () => Promise<void>;
  
  uploadResume: (file: File) => Promise<any>;
  generateRoadmap: (domain: string) => Promise<void>;
  generateFresherRoadmap: (domain: string, interests: string[], availableTime: string, learningStyle: string) => Promise<void>;
  updateRoadmapProgress: (completedPhases: number[], completedSkills: string[]) => Promise<void>;
  sendChatMessage: (message: string) => Promise<void>;
  analyzeSkillsGap: (domain: string) => Promise<void>;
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

  fetchLatestAnalysis: async () => {
    set({ isLoadingAnalysis: true });
    try {
      const data = await ResumeService.getLatestAnalysis();
      set({ latestAnalysis: data.analysis, isLoadingAnalysis: false });
    } catch (err) {
      set({ latestAnalysis: null, isLoadingAnalysis: false });
    }
  },

  fetchActiveRoadmap: async () => {
    set({ isLoadingRoadmap: true });
    try {
      const data = await RoadmapService.getActiveRoadmap();
      set({ activeRoadmap: data.roadmap, isLoadingRoadmap: false });
    } catch (err) {
      set({ activeRoadmap: null, isLoadingRoadmap: false });
    }
  },

  fetchChatHistory: async () => {
    set({ isLoadingChat: true });
    try {
      const data = await ChatService.getChatHistory();
      set({ chatMessages: data.messages, isLoadingChat: false });
    } catch (err) {
      set({ chatMessages: [], isLoadingChat: false });
    }
  },

  fetchLatestSkillReport: async () => {
    set({ isLoadingSkills: true });
    try {
      const data = await SkillsService.getLatestReport();
      set({ latestSkillReport: data.report, isLoadingSkills: false });
    } catch (err) {
      set({ latestSkillReport: null, isLoadingSkills: false });
    }
  },

  uploadResume: async (file: File) => {
    set({ isLoadingAnalysis: true });
    try {
      const data = await ResumeService.uploadResume(file);
      set({ latestAnalysis: data.analysis, isLoadingAnalysis: false });
      return data.analysis;
    } catch (err) {
      set({ isLoadingAnalysis: false });
      throw err;
    }
  },

  generateRoadmap: async (domain: string) => {
    set({ isLoadingRoadmap: true });
    try {
      const data = await RoadmapService.generateRoadmap(domain);
      set({ activeRoadmap: data.roadmap, isLoadingRoadmap: false });
    } catch (err) {
      set({ isLoadingRoadmap: false });
      throw err;
    }
  },

  generateFresherRoadmap: async (domain, interests, availableTime, learningStyle) => {
    set({ isLoadingRoadmap: true });
    try {
      const data = await RoadmapService.generateFresherRoadmap(domain, interests, availableTime, learningStyle);
      set({ activeRoadmap: data.roadmap, isLoadingRoadmap: false });
    } catch (err) {
      set({ isLoadingRoadmap: false });
      throw err;
    }
  },

  updateRoadmapProgress: async (completedPhases, completedSkills) => {
    const roadmap = get().activeRoadmap;
    if (!roadmap) return;

    try {
      const data = await RoadmapService.updateProgress(roadmap._id, completedPhases, completedSkills);
      set({ activeRoadmap: data.roadmap });
    } catch (err) {
      console.error('[ZUSTAND UPDATE ROADMAP PROGRESS ERROR]:', err);
    }
  },

  sendChatMessage: async (message: string) => {
    set({ isLoadingChat: true });
    try {
      const data = await ChatService.sendMessage(message);
      set({ chatMessages: data.messages, isLoadingChat: false });
    } catch (err) {
      set({ isLoadingChat: false });
      throw err;
    }
  },

  analyzeSkillsGap: async (domain: string) => {
    set({ isLoadingSkills: true });
    try {
      const data = await SkillsService.analyzeGap(domain);
      set({ latestSkillReport: data.report, isLoadingSkills: false });
    } catch (err) {
      set({ isLoadingSkills: false });
      throw err;
    }
  }
}));
