# MARKET TRENDS AI - FRONTEND IMPLEMENTATION GUIDE

## Overview

Yeh guide explain karta hai ki Market Trends AI ka frontend kaise banaya gaya hai aur kaise use karna hai.

---

## Project Structure

```
frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx          # Login page
│   │   ├── signup/
│   │   │   └── page.tsx          # Signup page with OTP
│   │   ├── forgot-password/
│   │   │   └── page.tsx          # Forgot password page
│   │   └── reset-password/
│   │       └── page.tsx          # Reset password page
│   ├── dashboard/
│   │   ├── page.tsx              # Dashboard overview
│   │   ├── new-simulation/
│   │   │   └── page.tsx          # New simulation form
│   │   ├── simulations/
│   │   │   ├── page.tsx          # Simulations history
│   │   │   └── [id]/
│   │   │       ├── results/
│   │   │       │   └── page.tsx  # Simulation results
│   │   │       └── processing/
│   │   │           └── page.tsx  # Processing page
│   │   ├── analytics/
│   │   │   └── page.tsx          # Analytics page
│   │   ├── wallet/
│   │   │   └── page.tsx          # Wallet page
│   │   ├── subscription/
│   │   │   └── page.tsx          # Subscription page
│   │   └── settings/
│   │       └── page.tsx          # Settings page
│   ├── admin/
│   │   ├── page.tsx              # Admin overview
│   │   ├── users/
│   │   │   └── page.tsx          # Users management
│   │   ├── subscriptions/
│   │   │   └── page.tsx          # Subscriptions management
│   │   ├── payments/
│   │   │   └── page.tsx          # Payments management
│   │   └── simulations/
│   │       └── page.tsx          # Simulations management
│   ├── pricing/
│   │   └── page.tsx              # Pricing page
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── ui/
│   │   ├── Button.tsx            # Button component
│   │   ├── Input.tsx             # Input component
│   │   ├── Card.tsx              # Card component
│   │   ├── Modal.tsx             # Modal component
│   │   ├── Dropdown.tsx          # Dropdown component
│   │   ├── Badge.tsx             # Badge component
│   │   ├── Skeleton.tsx          # Skeleton loader
│   │   └── Toast.tsx             # Toast notification
│   ├── layout/
│   │   ├── Sidebar.tsx           # Dashboard sidebar
│   │   ├── TopNav.tsx            # Top navigation
│   │   ├── DashboardLayout.tsx   # Dashboard layout wrapper
│   │   └── AdminLayout.tsx       # Admin layout wrapper
│   ├── dashboard/
│   │   ├── MetricCard.tsx        # Metric card component
│   │   ├── RecentSimulations.tsx # Recent simulations table
│   │   ├── Charts.tsx            # Chart components
│   │   └── QuickActions.tsx      # Quick action cards
│   ├── simulation/
│   │   ├── SimulationForm.tsx    # Multi-step form
│   │   ├── ProcessingScreen.tsx  # Processing animation
│   │   ├── ResultsHeader.tsx     # Results header
│   │   ├── PersonaCard.tsx       # Persona card
│   │   └── InsightsSection.tsx   # Insights section
│   └── common/
│       ├── Header.tsx            # Page header
│       ├── EmptyState.tsx        # Empty state
│       ├── ErrorBoundary.tsx     # Error boundary
│       └── LoadingSpinner.tsx    # Loading spinner
├── lib/
│   ├── api.ts                    # API client (Axios)
│   ├── auth.service.ts           # Auth service
│   ├── hooks.ts                  # Custom hooks
│   ├── utils.ts                  # Utility functions
│   └── constants.ts              # Constants
├── store/
│   ├── auth.store.ts             # Auth state (Zustand)
│   ├── ui.store.ts               # UI state
│   └── simulation.store.ts       # Simulation state
├── types/
│   ├── auth.ts                   # Auth types
│   ├── simulation.ts             # Simulation types
│   ├── user.ts                   # User types
│   └── api.ts                    # API response types
├── .env.local                    # Environment variables
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
└── next.config.ts                # Next.js config
```

---

## Key Features

### 1. Authentication System

**Signup Flow**:
- Step 1: Enter name and contact (email/phone)
- Step 2: Verify OTP
- Step 3: Create password
- Progress tracking
- Form validation
- Error handling

**Login Flow**:
- Email/phone login
- Password verification
- Remember me option
- Error handling

**Password Recovery**:
- Forgot password page
- Reset password page
- Email verification

### 2. Dashboard

**Layout**:
- Collapsible sidebar (250px)
- Top navigation (64px)
- Main content area
- Responsive on mobile

**Navigation Items**:
- Overview
- New Simulation
- My Simulations
- Analytics
- Wallet
- Subscription
- Settings
- Help & Support

**Overview Page**:
- Welcome greeting
- 4 metric cards
- Recent simulations table
- Charts (adoption trend, purchase intent)
- Quick action cards

### 3. Simulation Workspace

**4-Step Form**:
1. Product Information
   - Product name, category, description
   - Price, benefits, target problem
   - Competitor info
   - Image upload

2. Audience Configuration
   - Geography selection (Tier 1, 2, 3, Rural)
   - Age group selection
   - Income level selection
   - Occupation selection

3. Simulation Settings
   - Number of personas (10-100)
   - Simulation depth
   - Additional filters
   - Campaign details

4. Review & Confirm
   - Product summary
   - Audience summary
   - Simulation summary
   - Credit calculation
   - Start button

**Features**:
- Progress tracking
- Form validation
- Real-time credit calculation
- Error handling
- Loading states

### 4. Simulation Results

**Header**:
- Product name
- Simulation date
- Audience summary
- Persona count
- Download/Compare buttons

**Metrics**:
- Adoption Interest
- Purchase Intent
- Positive Sentiment
- Price Acceptance

**Charts**:
- Purchase decision distribution
- Age-wise interest
- Income-wise interest
- City tier comparison
- Sentiment distribution

**Personas**:
- Persona cards with details
- Decision badges (color-coded)
- Price sensitivity
- Motivations and objections
- AI explanations

**Insights**:
- Top objections
- Purchase motivations
- Pricing recommendations
- Product improvements
- Marketing recommendations
- Best audience segments

### 5. Analytics

**Metrics**:
- Total simulations
- Average adoption score
- Total personas generated
- Success rate

**Charts**:
- Simulations over time
- Adoption score trends
- Purchase intent trends
- Audience performance
- Top objections
- Sentiment analysis

**Features**:
- Date range filter
- Export data
- Tooltips on hover

### 6. Wallet & Subscription

**Wallet**:
- Available credits
- Top-up credits
- Total credits
- Used credits
- Transaction history

**Subscription**:
- Current plan details
- Plan expiry
- Remaining credits
- Usage limits
- Renewal information
- Cancel option

**Pricing**:
- 5 pricing tiers
- Feature comparison
- FAQ section
- Money-back guarantee

### 7. Admin Dashboard

**Overview**:
- Total users
- Active subscribers
- Total revenue
- Total simulations
- Failed simulations
- AI API usage

**Management Pages**:
- Users management
- Subscriptions management
- Payments management
- Simulations management
- Refunds management

---

## Design System

### Colors

```
Primary: #635BFF (Purple)
Secondary: #8B5CF6 (Lighter Purple)
Success: #16A34A (Green)
Warning: #F59E0B (Amber)
Error: #EF4444 (Red)
Info: #3B82F6 (Blue)

Background: #FFFFFF (White)
Secondary BG: #F8FAFC (Light Gray-Blue)
Text Primary: #111827 (Dark Gray)
Text Secondary: #64748B (Medium Gray)
Border: #E2E8F0 (Light Border)
```

### Typography

```
Heading 1: 32px, 700 weight
Heading 2: 24px, 700 weight
Heading 3: 20px, 600 weight
Body Large: 16px, 400 weight
Body Regular: 14px, 400 weight
Body Small: 12px, 400 weight
Label: 12px, 600 weight
```

### Spacing

```
xs: 4px
sm: 8px
md: 12px
lg: 16px
xl: 24px
2xl: 32px
3xl: 48px
4xl: 64px
```

### Border Radius

```
sm: 4px
md: 8px
lg: 12px
xl: 16px
2xl: 20px
full: 9999px
```

---

## Component Examples

### Button Component

```tsx
<Button variant="primary" size="md" disabled={false}>
  Click Me
</Button>
```

**Variants**: primary, secondary, tertiary, danger
**Sizes**: sm, md, lg
**States**: default, hover, active, disabled, loading

### Input Component

```tsx
<Input
  type="email"
  placeholder="Enter email"
  value={value}
  onChange={handleChange}
  error={error}
  disabled={false}
/>
```

**Types**: text, email, password, number, tel, date
**States**: default, focus, error, disabled

### Card Component

```tsx
<Card className="p-6">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>
```

**Features**: padding, shadow, border, hover effect

### Modal Component

```tsx
<Modal isOpen={isOpen} onClose={handleClose}>
  <Modal.Header>Title</Modal.Header>
  <Modal.Body>Content</Modal.Body>
  <Modal.Footer>
    <Button>Cancel</Button>
    <Button variant="primary">Confirm</Button>
  </Modal.Footer>
</Modal>
```

---

## API Integration

### Base URL

```
http://localhost:5000/api
```

### Authentication

```typescript
// Login
POST /auth/login
{
  email: string,
  password: string
}

// Signup
POST /auth/signup
{
  name: string,
  email: string,
  password: string,
  otp: string
}

// Send OTP
POST /auth/send-otp
{
  email: string
}

// Refresh Token
POST /auth/refresh-token

// Logout
POST /auth/logout
```

### Dashboard

```typescript
// Get overview data
GET /dashboard/overview

// Get recent simulations
GET /simulations?limit=5

// Get analytics
GET /analytics?startDate=...&endDate=...
```

### Simulations

```typescript
// Create simulation
POST /simulations
{
  productName: string,
  productCategory: string,
  productDescription: string,
  productPrice: number,
  productBenefits: string,
  targetProblem: string,
  competitorInfo: string,
  productImage: File,
  geography: string[],
  ageGroup: string[],
  incomeLevel: string[],
  occupation: string[],
  personaCount: number,
  simulationDepth: string,
  campaignDetails: string
}

// Get simulations
GET /simulations

// Get simulation by ID
GET /simulations/:id

// Get simulation results
GET /simulations/:id/results

// Get simulation processing status
GET /simulations/:id/status

// Compare simulations
POST /simulations/compare
{
  simulationIds: string[]
}

// Export simulation
GET /simulations/:id/export?format=pdf|csv
```

### Wallet

```typescript
// Get wallet info
GET /wallet

// Get transaction history
GET /wallet/transactions

// Top-up credits
POST /wallet/topup
{
  planId: string,
  paymentMethodId: string
}
```

### Subscription

```typescript
// Get current subscription
GET /subscription

// Get pricing plans
GET /pricing

// Subscribe to plan
POST /subscription/subscribe
{
  planId: string,
  paymentMethodId: string
}

// Cancel subscription
POST /subscription/cancel

// Upgrade subscription
POST /subscription/upgrade
{
  planId: string
}
```

---

## State Management

### Auth Store (Zustand)

```typescript
const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  login: (user, token) => set({ user, token, isAuthenticated: true }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
  setUser: (user) => set({ user }),
}));
```

### UI Store (Zustand)

```typescript
const useUIStore = create((set) => ({
  sidebarOpen: true,
  theme: 'light',
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setTheme: (theme) => set({ theme }),
}));
```

### Simulation Store (Zustand)

```typescript
const useSimulationStore = create((set) => ({
  simulations: [],
  currentSimulation: null,
  setSimulations: (simulations) => set({ simulations }),
  setCurrentSimulation: (simulation) => set({ currentSimulation: simulation }),
}));
```

---

## Custom Hooks

### useAuth

```typescript
const { user, isAuthenticated, login, logout } = useAuth();
```

### useSimulation

```typescript
const { simulations, loading, error, fetchSimulations } = useSimulation();
```

### useForm

```typescript
const { values, errors, handleChange, handleSubmit } = useForm({
  initialValues: {},
  onSubmit: handleFormSubmit,
});
```

### useApi

```typescript
const { data, loading, error, refetch } = useApi('/endpoint');
```

---

## Responsive Breakpoints

```
Mobile: 375px
Tablet: 768px
Desktop: 1024px
Large: 1440px
```

### Mobile Adjustments

- Sidebar becomes drawer
- Cards stack vertically
- Tables become card view
- Full-width buttons
- Modals full-screen

### Tablet Adjustments

- 2-column layouts
- Sidebar visible but narrower
- Charts side-by-side

### Desktop

- Full layout
- 3+ column layouts
- Sidebar always visible

---

## Performance Optimization

1. **Code Splitting**: Routes are automatically code-split
2. **Image Optimization**: Use Next.js Image component
3. **Lazy Loading**: Lazy load components and images
4. **Caching**: Cache API responses with TanStack Query
5. **Debouncing**: Debounce search inputs
6. **Virtualization**: Virtualize long lists

---

## Error Handling

### API Errors

```typescript
try {
  const response = await api.get('/endpoint');
} catch (error) {
  if (error.response?.status === 401) {
    // Unauthorized - redirect to login
  } else if (error.response?.status === 403) {
    // Forbidden - show error message
  } else if (error.response?.status === 500) {
    // Server error - show error message
  }
}
```

### Form Validation

```typescript
const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password too short'),
});

const { errors } = useForm({ schema });
```

---

## Testing

### Unit Tests

```typescript
describe('Button Component', () => {
  it('should render button', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });
});
```

### Integration Tests

```typescript
describe('Login Flow', () => {
  it('should login user', async () => {
    render(<LoginPage />);
    // Fill form
    // Submit
    // Check redirect
  });
});
```

---

## Deployment

### Build

```bash
npm run build
```

### Start

```bash
npm start
```

### Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## Troubleshooting

### Issue: API not connecting

**Solution**: Check NEXT_PUBLIC_API_URL in .env.local

### Issue: Styles not loading

**Solution**: Ensure Tailwind CSS is configured correctly

### Issue: TypeScript errors

**Solution**: Run `npm run type-check` to see all errors

### Issue: Build fails

**Solution**: Check console for errors, fix TypeScript issues

---

## Best Practices

1. **Use TypeScript**: Strict mode for type safety
2. **Component Reusability**: Create reusable components
3. **State Management**: Use Zustand for global state
4. **API Integration**: Use Axios with interceptors
5. **Error Handling**: Handle all error cases
6. **Loading States**: Show loading indicators
7. **Accessibility**: Use semantic HTML and ARIA
8. **Performance**: Optimize bundle size and rendering
9. **Testing**: Write tests for critical features
10. **Documentation**: Document components and APIs

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [TanStack Query Documentation](https://tanstack.com/query/latest)

---

**This guide provides everything needed to understand and work with the Market Trends AI frontend.**
