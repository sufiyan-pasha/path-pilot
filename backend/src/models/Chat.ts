import { Schema, model, Document, Types } from 'mongoose';

export interface IChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export interface IChat extends Document {
  userId: Types.ObjectId;
  messages: IChatMessage[];
  updatedAt: Date;
}

const ChatMessageSchema = new Schema<IChatMessage>({
  role: { type: String, enum: ['user', 'model'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const ChatSchema = new Schema<IChat>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  messages: { type: [ChatMessageSchema], default: [] },
  updatedAt: { type: Date, default: Date.now }
});

ChatSchema.pre<IChat>('save', function (next) {
  this.updatedAt = new Date();
  next();
});

export default model<IChat>('Chat', ChatSchema);
