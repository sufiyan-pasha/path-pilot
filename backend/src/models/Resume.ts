import { Schema, model, Document, Types } from 'mongoose';

export interface IRecommendedDomain {
  domain: string;
  matchPercentage: number;
  reason: string;
  salaryPotential: string;
  demandLevel: string;
  difficultyLevel: string;
  estimatedPrepTime: string;
}

export interface IParsedResume {
  skills: string[];
  strengths: string[];
  weaknesses: string[];
  experience: string[];
  tools: string[];
  interests: string[];
}

export interface IResume extends Document {
  userId: Types.ObjectId;
  rawText: string;
  parsedData: IParsedResume;
  recommendedDomains: IRecommendedDomain[];
  createdAt: Date;
}

const RecommendedDomainSchema = new Schema<IRecommendedDomain>({
  domain: { type: String, required: true },
  matchPercentage: { type: Number, required: true },
  reason: { type: String, required: true },
  salaryPotential: { type: String, required: true },
  demandLevel: { type: String, required: true },
  difficultyLevel: { type: String, required: true },
  estimatedPrepTime: { type: String, required: true }
});

const ResumeSchema = new Schema<IResume>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  rawText: { type: String, required: true },
  parsedData: {
    skills: { type: [String], default: [] },
    strengths: { type: [String], default: [] },
    weaknesses: { type: [String], default: [] },
    experience: { type: [String], default: [] },
    tools: { type: [String], default: [] },
    interests: { type: [String], default: [] }
  },
  recommendedDomains: { type: [RecommendedDomainSchema], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default model<IResume>('Resume', ResumeSchema);
