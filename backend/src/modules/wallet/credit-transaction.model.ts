import mongoose, { Schema, Document } from 'mongoose';

export interface ICreditTransaction extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'debit' | 'credit' | 'refund' | 'freeze' | 'unfreeze';
  amount: number;
  source: 'subscription' | 'topup' | 'refund' | 'admin' | 'system';
  referenceId?: string;
  balanceBefore: number;
  balanceAfter: number;
  status: 'pending' | 'completed' | 'failed' | 'reversed';
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

const creditTransactionSchema = new Schema<ICreditTransaction>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['debit', 'credit', 'refund', 'freeze', 'unfreeze'], required: true },
    amount: { type: Number, required: true },
    source: { type: String, enum: ['subscription', 'topup', 'refund', 'admin', 'system'], required: true },
    referenceId: String,
    balanceBefore: { type: Number, required: true },
    balanceAfter: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed', 'reversed'], default: 'completed' },
    metadata: Schema.Types.Mixed,
  },
  { timestamps: false },
);

creditTransactionSchema.index({ userId: 1, createdAt: -1 });
creditTransactionSchema.index({ referenceId: 1 });
creditTransactionSchema.index({ createdAt: -1 });

export const CreditTransaction = mongoose.model<ICreditTransaction>('CreditTransaction', creditTransactionSchema);
