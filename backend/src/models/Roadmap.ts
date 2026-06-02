import { Schema, model, Document, Types } from 'mongoose';

export interface IRoadmapSkill {
  name: string;
  websites: string[];
  documentation: string[];
  practicePlatforms: string[];
  beginnerResource: string;
  advancedResource: string;
  youtubePlaylists: string[];
  communityResource: string;
}

export interface IRoadmapProject {
  name: string;
  difficulty: string; // 'Beginner' | 'Intermediate' | 'Advanced'
  description: string;
  techStack: string[];
  outcomes: string[];
  estimatedTime: string;
  githubInspiration: string;
}

export interface IRoadmapPhase {
  phaseNumber: number;
  title: string;
  description: string;
  skills: IRoadmapSkill[];
  projects: IRoadmapProject[];
  milestones: string[];
  interviewPrepPlan?: string;
}

export interface IRoadmapPreferences {
  interests: string[];
  availableTime: string;
  learningStyle: string;
}

export interface IRoadmap extends Document {
  userId: Types.ObjectId;
  domain: string;
  isFresherMode: boolean;
  preferences?: IRoadmapPreferences;
  phases: IRoadmapPhase[];
  progress: {
    completedPhases: number[];
    completedSkills: string[];
  };
  createdAt: Date;
}

const RoadmapSkillSchema = new Schema<IRoadmapSkill>({
  name: { type: String, required: true },
  websites: { type: [String], default: [] },
  documentation: { type: [String], default: [] },
  practicePlatforms: { type: [String], default: [] },
  beginnerResource: { type: String, default: '' },
  advancedResource: { type: String, default: '' },
  youtubePlaylists: { type: [String], default: [] },
  communityResource: { type: String, default: '' }
});

const RoadmapProjectSchema = new Schema<IRoadmapProject>({
  name: { type: String, required: true },
  difficulty: { type: String, required: true },
  description: { type: String, required: true },
  techStack: { type: [String], default: [] },
  outcomes: { type: [String], default: [] },
  estimatedTime: { type: String, default: '' },
  githubInspiration: { type: String, default: '' }
});

const RoadmapPhaseSchema = new Schema<IRoadmapPhase>({
  phaseNumber: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  skills: { type: [RoadmapSkillSchema], default: [] },
  projects: { type: [RoadmapProjectSchema], default: [] },
  milestones: { type: [String], default: [] },
  interviewPrepPlan: { type: String, default: '' }
});

const RoadmapSchema = new Schema<IRoadmap>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  domain: { type: String, required: true },
  isFresherMode: { type: Boolean, default: false },
  preferences: {
    interests: { type: [String], default: [] },
    availableTime: { type: String, default: '' },
    learningStyle: { type: String, default: '' }
  },
  phases: { type: [RoadmapPhaseSchema], default: [] },
  progress: {
    completedPhases: { type: [Number], default: [] },
    completedSkills: { type: [String], default: [] }
  },
  createdAt: { type: Date, default: Date.now }
});

export default model<IRoadmap>('Roadmap', RoadmapSchema);
