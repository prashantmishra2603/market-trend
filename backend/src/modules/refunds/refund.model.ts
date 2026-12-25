import mongoose, { Schema, Document } from 'mongoose';
import { RefundStatus } from '../../types';

export interface IRefund extends Document {
  userId: mongoose.Types.ObjectId;
  paymentId: string;
  amount: number;
  reason: string;
  status: RefundStatus;
  usedCredits?: number;
  deductionAmount?: number;
  gatewayFee?: number;
  refundAmount?: number;
  processedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const refundSchema = new Schema<IRefund>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    paymentId: { type: String, required: true, unique: true },
    amount: { type: Number, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected', 'processed'], default: 'pending' },
    usedCredits: Number,
    deductionAmount: Number,
    gatewayFee: Number,
    refundAmount: Number,
    processedAt: Date,
    notes: String,
  },
  { timestamps: true },
);

refundSchema.index({ userId: 1, status: 1 });
refundSchema.index({ paymentId: 1 });
refundSchema.index({ createdAt: -1 });

export const Refund = mongoose.model<IRefund>('Refund', refundSchema);
