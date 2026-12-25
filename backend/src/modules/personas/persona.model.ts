import mongoose, { Schema, Document } from 'mongoose';

export interface IPersona extends Document {
  simulationId: mongoose.Types.ObjectId;
  personaId: string;
  name: string;
  age: number;
  city: string;
  state: string;
  tier: 'tier1' | 'tier2' | 'tier3' | 'rural';
  occupation: string;
  monthlyIncome: string;
  education: string;
  householdSize: number;
  lifestyle: string;
  brandTrust: number;
  priceSensitivity: number;
  purchaseFrequency: string;
  decision: 'strongly_buy' | 'likely_buy' | 'hesitant' | 'unlikely_buy' | 'reject';
  purchaseIntention: number;
  reasoning: string;
  objections: string[];
  suggestedImprovements: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  createdAt: Date;
}

const personaSchema = new Schema<IPersona>(
  {
    simulationId: { type: Schema.Types.ObjectId, ref: 'Simulation', required: true, index: true },
    personaId: { type: String, required: true },
    name: { type: String, required: true },
    age: { type: Number, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    tier: { type: String, enum: ['tier1', 'tier2', 'tier3', 'rural'], required: true },
    occupation: { type: String, required: true },
    monthlyIncome: { type: String, required: true },
    education: { type: String, required: true },
    householdSize: { type: Number, required: true },
    lifestyle: String,
    brandTrust: { type: Number, min: 0, max: 100 },
    priceSensitivity: { type: Number, min: 0, max: 100 },
    purchaseFrequency: String,
    decision: {
      type: String,
      enum: ['strongly_buy', 'likely_buy', 'hesitant', 'unlikely_buy', 'reject'],
      required: true,
    },
    purchaseIntention: { type: Number, min: 0, max: 100 },
    reasoning: { type: String, required: true },
    objections: [String],
    suggestedImprovements: [String],
    sentiment: { type: String, enum: ['positive', 'neutral', 'negative'], required: true },
  },
  { timestamps: true },
);

personaSchema.index({ simulationId: 1 });

export const Persona = mongoose.model<IPersona>('Persona', personaSchema);
