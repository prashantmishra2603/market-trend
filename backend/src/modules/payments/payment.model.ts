import mongoose, { Schema, Document } from 'mongoose';
import { PaymentStatus } from '../../types';

export interface IPayment extends Document {
  userId: mongoose.Types.ObjectId;
  orderId: string;
  paymentId?: string;
  subscriptionId?: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  type: 'subscription' | 'topup';
  planId?: string;
  packId?: string;
  verifiedAt?: Date;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

const paymentSchema = new Schema<IPayment>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    orderId: { type: String, required: true, unique: true },
    paymentId: String,
    subscriptionId: String,
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    status: { type: String, enum: ['pending', 'success', 'failed', 'refunded', 'disputed'], default: 'pending' },
    type: { type: String, enum: ['subscription', 'topup'], required: true },
    planId: String,
    packId: String,
    verifiedAt: Date,
    metadata: Schema.Types.Mixed,
  },
  { timestamps: true },
);

paymentSchema.index({ userId: 1, status: 1 });
paymentSchema.index({ orderId: 1 });
paymentSchema.index({ paymentId: 1 });
paymentSchema.index({ createdAt: -1 });

export const Payment = mongoose.model<IPayment>('Payment', paymentSchema);
