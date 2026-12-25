export interface JWTPayload {
  userId: string;
  email: string;
  role: 'user' | 'admin';
  iat?: number;
  exp?: number;
}

export interface AuthRequest {
  userId: string;
  email: string;
  role: 'user' | 'admin';
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export type SimulationStatus = 'queued' | 'processing' | 'validating' | 'completed' | 'failed';
export type SubscriptionStatus = 'active' | 'expired' | 'cancelled' | 'pending';
export type PaymentStatus = 'pending' | 'success' | 'failed' | 'refunded' | 'disputed';
export type RefundStatus = 'pending' | 'approved' | 'rejected' | 'processed';

export interface LocationFilter {
  type: 'tier1' | 'tier2' | 'tier3' | 'rural' | 'city' | 'state' | 'region';
  value: string;
}

export interface AudienceFilter {
  locations?: LocationFilter[];
  ageRange?: [number, number];
  incomeRange?: [number, number];
  occupations?: string[];
  education?: string[];
  familySize?: [number, number];
  languages?: string[];
  lifestyle?: string[];
  purchaseFrequency?: string;
  spendingBehaviour?: string;
}
