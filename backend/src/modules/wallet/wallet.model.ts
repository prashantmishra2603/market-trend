import mongoose, { Schema, Document } from 'mongoose';

export interface IUserWallet extends Document {
  userId: mongoose.Types.ObjectId;
  planCredits: number;
  topupCredits: number;
  frozenCredits: number;
  dailyUsage: number;
  monthlyUsage: number;
  lastResetDate: Date;
  updatedAt: Date;
}

const userWalletSchema = new Schema<IUserWallet>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    planCredits: { type: Number, default: 0, min: 0 },
    topupCredits: { type: Number, default: 0, min: 0 },
    frozenCredits: { type: Number, default: 0, min: 0 },
    dailyUsage: { type: Number, default: 0, min: 0 },
    monthlyUsage: { type: Number, default: 0, min: 0 },
    lastResetDate: { type: Date, default: () => new Date() },
  },
  { timestamps: true },
);

userWalletSchema.index({ userId: 1 });

export const UserWallet = mongoose.model<IUserWallet>('UserWallet', userWalletSchema);
