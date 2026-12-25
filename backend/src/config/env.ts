import dotenv from 'dotenv';

dotenv.config();

function required(key: string): string {
  const val = process.env[key];
  if (!val) {
    console.error(`❌ Missing required environment variable: ${key}`);
    process.exit(1);
  }
  return val;
}

function optional(key: string, fallback = ''): string {
  return process.env[key] || fallback;
}

export const env = {
  PORT: optional('PORT', '5000'),
  NODE_ENV: (optional('NODE_ENV', 'development')) as 'development' | 'production' | 'test',
  MONGODB_URI: required('MONGODB_URI'),
  JWT_ACCESS_SECRET: required('JWT_ACCESS_SECRET'),
  JWT_REFRESH_SECRET: required('JWT_REFRESH_SECRET'),
  JWT_ACCESS_EXPIRES: optional('JWT_ACCESS_EXPIRES', '15m'),
  JWT_REFRESH_EXPIRES: optional('JWT_REFRESH_EXPIRES', '7d'),
  GEMINI_API_KEY: optional('GEMINI_API_KEY'),
  GEMINI_MODEL: optional('GEMINI_MODEL', 'gemini-1.5-flash'),
  RAZORPAY_KEY_ID: optional('RAZORPAY_KEY_ID'),
  RAZORPAY_KEY_SECRET: optional('RAZORPAY_KEY_SECRET'),
  RAZORPAY_WEBHOOK_SECRET: optional('RAZORPAY_WEBHOOK_SECRET'),
  REDIS_URL: optional('REDIS_URL', 'redis://localhost:6379'),
  FRONTEND_URL: optional('FRONTEND_URL', 'http://localhost:3000'),
  ADMIN_EMAIL: optional('ADMIN_EMAIL'),
  RATE_LIMIT_WINDOW_MS: optional('RATE_LIMIT_WINDOW_MS', '900000'),
  RATE_LIMIT_MAX: optional('RATE_LIMIT_MAX', '100'),
} as const;
