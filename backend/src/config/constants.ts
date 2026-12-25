export const PLANS = {
  weekly_trial: {
    id: 'weekly_trial',
    name: 'Weekly Trial',
    price: 499,
    credits: 5,
    durationDays: 7,
    maxPersonasPerRun: 25,
    runsPerDay: 3,
    runsPerMonth: null,
    freeExports: false,
    tier2Tier3Filters: false,
    creditsReset: false,
    refundable: false,
  },
  monthly: {
    id: 'monthly',
    name: 'Monthly',
    price: 1499,
    credits: 25,
    durationDays: 30,
    maxPersonasPerRun: 50,
    runsPerDay: 10,
    runsPerMonth: null,
    freeExports: false,
    tier2Tier3Filters: false,
    creditsReset: true,
    refundable: true,
  },
  quarterly: {
    id: 'quarterly',
    name: '3 Months',
    price: 3799,
    credits: 85,
    durationDays: 90,
    maxPersonasPerRun: 50,
    runsPerDay: 15,
    runsPerMonth: null,
    freeExports: false,
    tier2Tier3Filters: false,
    creditsReset: false,
    refundable: true,
  },
  biannual: {
    id: 'biannual',
    name: '6 Months',
    price: 6749,
    credits: 180,
    durationDays: 180,
    maxPersonasPerRun: 50,
    runsPerDay: 20,
    runsPerMonth: null,
    freeExports: false,
    tier2Tier3Filters: true,
    creditsReset: false,
    refundable: true,
  },
  yearly: {
    id: 'yearly',
    name: '1 Year',
    price: 11699,
    credits: -1,
    durationDays: 365,
    maxPersonasPerRun: 100,
    runsPerDay: 15,
    runsPerMonth: 450,
    freeExports: true,
    tier2Tier3Filters: true,
    creditsReset: false,
    refundable: true,
  },
} as const;

export const TOPUP_PACKS = {
  mini_booster: {
    id: 'mini_booster',
    name: 'Mini Booster',
    price: 349,
    credits: 5,
    validityDays: 30,
  },
  growth_pack: {
    id: 'growth_pack',
    name: 'Growth Pack',
    price: 899,
    credits: 15,
    validityDays: 60,
  },
  agency_scale: {
    id: 'agency_scale',
    name: 'Agency Scale',
    price: 2499,
    credits: 50,
    validityDays: 90,
  },
} as const;

export const CREDIT_COSTS = {
  standard_simulation: 1,
  deep_simulation: 2,
  pdf_export: 0.5,
  csv_export: 0.5,
  yearly_export: 0,
} as const;

export const SIMULATION_MODES = {
  standard: { maxPersonas: 25, creditCost: 1 },
  deep: { maxPersonas: 50, creditCost: 2 },
  enterprise: { maxPersonas: 100, creditCost: 3 },
} as const;

export const OTP_CONFIG = {
  length: 6,
  expiryMinutes: 10,
  maxAttempts: 5,
  resendCooldownSeconds: 60,
} as const;

export const GRACE_PERIOD_DAYS = 7;
export const REFUND_WINDOW_DAYS = 7;
export const REFUND_PER_SIMULATION_DEDUCTION = 100;
export const REFUND_GATEWAY_FEE_PERCENT = 5;
export const MAX_IMAGES_PER_SIMULATION = 5;
export const MAX_IMAGE_SIZE_MB = 10;
