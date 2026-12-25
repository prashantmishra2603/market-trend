import mongoose, { Schema, Document } from 'mongoose';
import { SimulationStatus, AudienceFilter } from '../../types';

export interface ISimulation extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  scenario: string;
  images?: string[];
  filters: AudienceFilter;
  personaCount: number;
  mode: 'standard' | 'deep' | 'enterprise';
  status: SimulationStatus;
  result?: {
    adoptionScore: number;
    strongBuy: number;
    likelyBuy: number;
    hesitant: number;
    unlikelyBuy: number;
    reject: number;
    positiveSentiment: number;
    neutralSentiment: number;
    negativeSentiment: number;
    topObjections: string[];
    recommendations: string[];
    personas: mongoose.Types.ObjectId[];
  };
  creditCost: number;
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

const simulationSchema = new Schema<ISimulation>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true },
    scenario: { type: String, required: true },
    images: [String],
    filters: Schema.Types.Mixed,
    personaCount: { type: Number, required: true },
    mode: { type: String, enum: ['standard', 'deep', 'enterprise'], default: 'standard' },
    status: { type: String, enum: ['queued', 'processing', 'validating', 'completed', 'failed'], default: 'queued' },
    result: {
      adoptionScore: Number,
      strongBuy: Number,
      likelyBuy: Number,
      hesitant: Number,
      unlikelyBuy: Number,
      reject: Number,
      positiveSentiment: Number,
      neutralSentiment: Number,
      negativeSentiment: Number,
      topObjections: [String],
      recommendations: [String],
      personas: [{ type: Schema.Types.ObjectId, ref: 'Persona' }],
    },
    creditCost: { type: Number, required: true },
    errorMessage: String,
  },
  { timestamps: true },
);

simulationSchema.index({ userId: 1, createdAt: -1 });
simulationSchema.index({ status: 1 });

export const Simulation = mongoose.model<ISimulation>('Simulation', simulationSchema);
