import { Schema, model, Document, Types } from 'mongoose';

export interface ISkillGap {
  skillName: string;
  currentStatus: 'missing' | 'beginner' | 'intermediate';
  requiredLevel: string;
  gapDetails: string;
  actionSteps: string[];
}

export interface ISkillReport extends Document {
  userId: Types.ObjectId;
  domain: string;
  skillsAnalyzed: string[];
  gaps: ISkillGap[];
  createdAt: Date;
}

const SkillGapSchema = new Schema<ISkillGap>({
  skillName: { type: String, required: true },
  currentStatus: { type: String, enum: ['missing', 'beginner', 'intermediate'], required: true },
  requiredLevel: { type: String, required: true },
  gapDetails: { type: String, required: true },
  actionSteps: { type: [String], default: [] }
});

const SkillReportSchema = new Schema<ISkillReport>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  domain: { type: String, required: true },
  skillsAnalyzed: { type: [String], default: [] },
  gaps: { type: [SkillGapSchema], default: [] },
  createdAt: { type: Date, default: Date.now }
});

export default model<ISkillReport>('SkillReport', SkillReportSchema);
