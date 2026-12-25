# Credit System Logic

## Overview

The credit system uses a dual-balance approach with plan credits and topup credits, with strict deduction priority and fair usage enforcement.

## Credit Types

### Plan Credits
- Allocated monthly or for fixed-duration plans
- Reset on subscription renewal (monthly plans only)
- Frozen after subscription expiry (7-day grace period)
- Unlocked on renewal

### Topup Credits
- Purchased separately
- Expire based on pack validity (30-90 days)
- Consumed in earliest-expiry-first order
- Non-refundable except for failed operations

## Credit Costs

```
Standard Simulation: 1 credit
Deep Simulation: 2 credits
PDF Export: 0.5 credits
CSV Export: 0.5 credits
Yearly Plan Exports: 0 credits (free)
```

## Deduction Priority

When a user runs a simulation:

1. **Eligibility Check**
   - Verify active subscription
   - Check daily fair usage limit
   - Check monthly fair usage limit

2. **Plan Credit Deduction**
   - If daily allowance remains: deduct from plan credits
   - If daily allowance exhausted: skip to topup

3. **Topup Credit Deduction**
   - If plan allowance exhausted: deduct from topup credits
   - Use earliest-expiry-first order
   - Allow unlimited topup usage (no daily limit)

4. **Failure Handling**
   - If simulation fails: restore credits within 5 minutes
   - If payment fails: restore credits immediately
   - Log all reversals

## Fair Usage Limits

### Monthly Plans
- Daily limit: 10 runs
- Monthly limit: unlimited (but daily limit applies)
- Max personas per run: 50

### Quarterly Plans
- Daily limit: 15 runs
- Monthly limit: unlimited
- Max personas per run: 50

### Biannual Plans
- Daily limit: 20 runs
- Monthly limit: unlimited
- Max personas per run: 50

### Yearly Plans
- Daily limit: 15 runs
- Monthly limit: 450 runs
- Max personas per run: 100
- Unlimited credits (fair use policy)

### Weekly Trial
- Daily limit: 3 runs
- Monthly limit: 21 runs (7 days)
- Max personas per run: 25

## Subscription Expiry Handling

### Grace Period (7 days)
- Credits frozen but not deleted
- User cannot run simulations
- User can renew subscription

### After Grace Period
- Credits remain frozen
- User must renew to unlock
- No automatic deletion

### On Renewal
- Frozen credits unlocked
- New plan credits allocated
- Topup credits remain active

## Topup Freeze and Unlock

### Freeze Conditions
- Subscription expires
- Grace period ends (7 days)

### Unlock Conditions
- Subscription renewed
- User purchases new subscription

### Freeze Duration
- Configurable (default: until renewal)
- Can be manually adjusted by admin

## Transaction Ledger

Every credit operation creates an immutable transaction record:

```typescript
{
  userId: ObjectId
  type: 'debit' | 'credit' | 'refund' | 'freeze' | 'unfreeze'
  amount: number
  source: 'subscription' | 'topup' | 'refund' | 'admin' | 'system'
  referenceId: string // simulation ID, payment ID, etc.
  balanceBefore: number
  balanceAfter: number
  status: 'pending' | 'completed' | 'failed' | 'reversed'
  metadata: object
  createdAt: Date
}
```

## Reserve, Commit, Release Pattern

For atomic operations:

```
1. RESERVE: Lock credits, create pending transaction
2. COMMIT: Mark transaction completed, update balance
3. RELEASE: Unlock credits if operation fails
```

## Refund Logic

### Eligibility
- Within 7 days of purchase
- Plan not fully used

### Calculation
```
Refund Amount = Original Amount - (Used Credits × ₹100) - (5% Gateway Fee)
```

### Processing
- Admin approval required
- Processed within 2 business days
- Arrives in 5-7 working days

### Non-Refundable
- Weekly Trial (once activated)
- Topup packs (except failed operations)
- After 7-day window

## Concurrent Access Control

- Use MongoDB atomic operations
- Implement optimistic locking with version numbers
- Retry on conflict
- Log all conflicts for monitoring

## Monitoring and Alerts

- Daily credit usage reports
- Alert on unusual patterns
- Track failed simulations
- Monitor refund requests
- Audit all admin adjustments

## Admin Operations

Admins can:
- Adjust user credits with reason
- Freeze/unfreeze credits
- Reverse transactions
- View complete transaction history
- Generate credit reports

All admin operations are logged with actor ID, timestamp, and reason.
