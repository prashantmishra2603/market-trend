import mongoose, { Schema, Document } from 'mongoose';
import { SubscriptionStatus } from '../../types';

export interface ISubscription extends Document {
  userId: mongoose.Types.ObjectId;
  planId: string;
  status: SubscriptionStatus;
  startDate: Date;
  expiryDate: Date;
  renewalStatus: 'active' | 'cancelled' | 'paused';
  razorpaySubscriptionId?: string;
  lastBillingDate?: Date;
  nextBillingDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const subscriptionSchema = new Schema<ISubscription>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    planId: { type: String, required: true },
    status: { type: String, enum: ['active', 'expired', 'cancelled', 'pending'], default: 'pending' },
    startDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
    renewalStatus: { type: String, enum: ['active', 'cancelled', 'paused'], default: 'active' },
    razorpaySubscriptionId: String,
    lastBillingDate: Date,
    nextBillingDate: Date,
  },
  { timestamps: true },
);

subscriptionSchema.index({ userId: 1, status: 1 });
subscriptionSchema.index({ expiryDate: 1 });
subscriptionSchema.index({ razorpaySubscriptionId: 1 });

export const Subscription = mongoose.model<ISubscription>('Subscription', subscriptionSchema);
