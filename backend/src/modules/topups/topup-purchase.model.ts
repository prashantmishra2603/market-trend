import mongoose, { Schema, Document } from 'mongoose';

export interface ITopUpPurchase extends Document {
  userId: mongoose.Types.ObjectId;
  packId: string;
  paymentId: string;
  creditsPurchased: number;
  creditsRemaining: number;
  purchasedAt: Date;
  expiresAt: Date;
  status: 'active' | 'expired' | 'exhausted';
  createdAt: Date;
  updatedAt: Date;
}

const topUpPurchaseSchema = new Schema<ITopUpPurchase>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    packId: { type: String, required: true },
    paymentId: { type: String, required: true, unique: true },
    creditsPurchased: { type: Number, required: true },
    creditsRemaining: { type: Number, required: true },
    purchasedAt: { type: Date, default: () => new Date() },
    expiresAt: { type: Date, required: true },
    status: { type: String, enum: ['active', 'expired', 'exhausted'], default: 'active' },
  },
  { timestamps: true },
);

topUpPurchaseSchema.index({ userId: 1, status: 1 });
topUpPurchaseSchema.index({ expiresAt: 1 });

export const TopUpPurchase = mongoose.model<ITopUpPurchase>('TopUpPurchase', topUpPurchaseSchema);
