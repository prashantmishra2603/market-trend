import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  mobile?: string;
  passwordHash?: string;
  googleId?: string;
  emailVerified: boolean;
  mobileVerified: boolean;
  role: 'user' | 'admin';
  profile?: {
    avatar?: string;
    company?: string;
    industry?: string;
    bio?: string;
  };
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    mobile: { type: String, sparse: true, unique: true },
    passwordHash: { type: String },
    googleId: { type: String, sparse: true, unique: true },
    emailVerified: { type: Boolean, default: false },
    mobileVerified: { type: Boolean, default: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    profile: {
      avatar: String,
      company: String,
      industry: String,
      bio: String,
    },
    lastLogin: Date,
  },
  { timestamps: true },
);

userSchema.index({ email: 1 });
userSchema.index({ mobile: 1 });
userSchema.index({ googleId: 1 });
userSchema.index({ createdAt: -1 });

export const User = mongoose.model<IUser>('User', userSchema);
