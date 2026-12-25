# Database Schema

## Collections

### User
Stores user account information.

```typescript
{
  _id: ObjectId
  name: string
  email: string (unique)
  mobile?: string (unique)
  passwordHash?: string
  googleId?: string (unique)
  emailVerified: boolean
  mobileVerified: boolean
  role: 'user' | 'admin'
  profile?: {
    avatar?: string
    company?: string
    industry?: string
    bio?: string
  }
  lastLogin?: Date
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- email
- mobile
- googleId
- createdAt

### Subscription
Tracks user subscription plans.

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  planId: string
  status: 'active' | 'expired' | 'cancelled' | 'pending'
  startDate: Date
  expiryDate: Date
  renewalStatus: 'active' | 'cancelled' | 'paused'
  razorpaySubscriptionId?: string
  lastBillingDate?: Date
  nextBillingDate?: Date
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- userId, status
- expiryDate
- razorpaySubscriptionId

### UserWallet
Tracks user credit balances.

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User, unique)
  planCredits: number (min: 0)
  topupCredits: number (min: 0)
  frozenCredits: number (min: 0)
  dailyUsage: number (min: 0)
  monthlyUsage: number (min: 0)
  lastResetDate: Date
  updatedAt: Date
}
```

**Indexes:**
- userId

### CreditTransaction
Immutable ledger of all credit operations.

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  type: 'debit' | 'credit' | 'refund' | 'freeze' | 'unfreeze'
  amount: number
  source: 'subscription' | 'topup' | 'refund' | 'admin' | 'system'
  referenceId?: string
  balanceBefore: number
  balanceAfter: number
  status: 'pending' | 'completed' | 'failed' | 'reversed'
  metadata?: object
  createdAt: Date
}
```

**Indexes:**
- userId, createdAt
- referenceId
- createdAt

### TopUpPurchase
Tracks topup credit purchases.

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  packId: string
  paymentId: string (unique)
  creditsPurchased: number
  creditsRemaining: number
  purchasedAt: Date
  expiresAt: Date
  status: 'active' | 'expired' | 'exhausted'
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- userId, status
- expiresAt

### OTP
Stores OTP records for verification.

```typescript
{
  _id: ObjectId
  userId?: ObjectId (ref: User)
  destination: string
  hashedOtp: string
  expiresAt: Date (TTL index)
  attempts: number
  purpose: 'signup' | 'login' | 'password_reset' | 'email_verification' | 'mobile_verification'
  createdAt: Date
}
```

**Indexes:**
- destination, purpose
- expiresAt (TTL)

### Payment
Tracks all payment transactions.

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  orderId: string (unique)
  paymentId?: string
  subscriptionId?: string
  amount: number
  currency: string
  status: 'pending' | 'success' | 'failed' | 'refunded' | 'disputed'
  type: 'subscription' | 'topup'
  planId?: string
  packId?: string
  verifiedAt?: Date
  metadata?: object
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- userId, status
- orderId
- paymentId
- createdAt

### Simulation
Stores simulation requests and results.

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  title: string
  scenario: string
  images?: [string]
  filters: object
  personaCount: number
  mode: 'standard' | 'deep' | 'enterprise'
  status: 'queued' | 'processing' | 'validating' | 'completed' | 'failed'
  result?: {
    adoptionScore: number
    strongBuy: number
    likelyBuy: number
    hesitant: number
    unlikelyBuy: number
    reject: number
    positiveSentiment: number
    neutralSentiment: number
    negativeSentiment: number
    topObjections: [string]
    recommendations: [string]
    personas: [ObjectId]
  }
  creditCost: number
  errorMessage?: string
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- userId, createdAt
- status

### Persona
Stores synthetic consumer personas.

```typescript
{
  _id: ObjectId
  simulationId: ObjectId (ref: Simulation)
  personaId: string
  name: string
  age: number
  city: string
  state: string
  tier: 'tier1' | 'tier2' | 'tier3' | 'rural'
  occupation: string
  monthlyIncome: string
  education: string
  householdSize: number
  lifestyle: string
  brandTrust: number (0-100)
  priceSensitivity: number (0-100)
  purchaseFrequency: string
  decision: 'strongly_buy' | 'likely_buy' | 'hesitant' | 'unlikely_buy' | 'reject'
  purchaseIntention: number (0-100)
  reasoning: string
  objections: [string]
  suggestedImprovements: [string]
  sentiment: 'positive' | 'neutral' | 'negative'
  createdAt: Date
}
```

**Indexes:**
- simulationId

### Refund
Tracks refund requests and processing.

```typescript
{
  _id: ObjectId
  userId: ObjectId (ref: User)
  paymentId: string (unique)
  amount: number
  reason: string
  status: 'pending' | 'approved' | 'rejected' | 'processed'
  usedCredits?: number
  deductionAmount?: number
  gatewayFee?: number
  refundAmount?: number
  processedAt?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- userId, status
- paymentId
- createdAt

### AuditLog
Immutable audit trail of all actions.

```typescript
{
  _id: ObjectId
  actorId?: ObjectId (ref: User)
  action: string
  resource: string
  resourceId?: string
  metadata?: object
  ipAddress?: string
  userAgent?: string
  timestamp: Date
}
```

**Indexes:**
- actorId, timestamp
- resource, timestamp
- action

## Replica Set Configuration

MongoDB must be configured as a replica set for transaction support:

```bash
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "localhost:27017" }
  ]
})
```

## Backup Strategy

- Daily automated backups via MongoDB Atlas
- Point-in-time recovery enabled
- 30-day retention policy
- Test restore procedures monthly
