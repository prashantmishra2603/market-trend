# Market Trends AI

AI-powered Indian consumer research and market simulation platform.

**Tagline:** Test Before You Launch.

## Overview

Market Trends AI is a production-ready B2B SaaS platform that enables businesses to test products, pricing, advertising campaigns, and business ideas with AI-generated synthetic Indian consumers before launching in the real market.

## Technology Stack

### Frontend
- Next.js 16+ with App Router
- React 19 with TypeScript strict mode
- Tailwind CSS
- shadcn/ui components
- Lucide React icons
- Recharts for analytics
- React Hook Form with Zod validation
- TanStack Query for data fetching
- Zustand for state management

### Backend
- Node.js with Express
- TypeScript
- MongoDB Atlas with replica sets
- Redis for caching and job queues
- BullMQ for background jobs
- Google Gemini API for AI
- Razorpay for payments
- AWS S3 / Cloudflare R2 for storage

### Infrastructure
- Vercel (frontend)
- Render (backend)
- MongoDB Atlas
- Redis
- Cloudflare R2 / AWS S3

## Project Structure

```
market-trends-ai/
├── frontend/              # Next.js application
│   ├── app/              # App Router pages
│   ├── components/       # React components
│   ├── lib/              # Utilities and stores
│   └── public/           # Static assets
├── backend/              # Express API
│   ├── src/
│   │   ├── config/       # Configuration
│   │   ├── middleware/   # Express middleware
│   │   ├── modules/      # Feature modules
│   │   ├── types/        # TypeScript types
│   │   └── utils/        # Utilities
│   └── tests/            # Test files
└── docs/                 # Documentation
```

## Development Phases

1. **Phase 1:** Project setup, design system, database connection ✅
2. **Phase 2:** Authentication, OTP, user management
3. **Phase 3:** Wallet, plans, credit ledger, subscriptions
4. **Phase 4:** Gemini text simulation, synthetic personas
5. **Phase 5:** Image upload, analysis, multimodal simulation
6. **Phase 6:** Analytics, simulation history
7. **Phase 7:** Razorpay subscriptions, top-up payments
8. **Phase 8:** PDF/CSV exports, refunds, cancellation
9. **Phase 9:** Admin dashboard
10. **Phase 10:** Security, testing, deployment

## Getting Started

### Prerequisites
- Node.js 24+
- npm 11+
- MongoDB Atlas account
- Redis instance
- Google Gemini API key
- Razorpay account

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000` for frontend and `http://localhost:5000/api-docs` for API documentation.

## Key Features

- Email and mobile OTP authentication
- Google OAuth integration
- AI-powered synthetic consumer generation
- Product image analysis with Gemini
- Audience segmentation and filtering
- Credit-based simulation system
- Razorpay subscription and payment integration
- PDF and CSV report exports
- Admin dashboard for platform management
- Comprehensive audit logging

## Database Models

- User
- Subscription
- UserWallet
- CreditTransaction
- TopUpPurchase
- OTP
- Payment
- Simulation
- Persona
- Refund
- AuditLog

## API Documentation

Swagger documentation available at `/api-docs` after starting the backend.

## Security

- JWT authentication with access and refresh tokens
- Rate limiting on all endpoints
- Input validation with Zod
- CORS protection
- Helmet security headers
- Secure password hashing with bcryptjs
- OTP rate limiting and attempt tracking
- Webhook signature verification

## Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## Deployment

See `docs/DEPLOYMENT.md` for detailed deployment instructions.

## License

Proprietary - All rights reserved
