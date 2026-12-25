# MARKET TRENDS AI - PREMIUM FRONTEND UI PROMPT

## PROJECT OVERVIEW

Build a premium, modern, clean SaaS frontend for **Market Trends AI** - an AI-powered Indian market research and consumer behavior simulation platform.

The UI should feel professional, minimal, and elegant - comparable to ChatGPT, Linear, or Stripe.

---

## TECHNOLOGY STACK

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Charts**: Recharts
- **Animations**: Framer Motion (subtle)
- **HTTP Client**: Axios
- **Notifications**: Sonner (toast notifications)

---

## DESIGN SYSTEM

### Color Palette

```
Primary Background: #FFFFFF (white)
Secondary Background: #F8FAFC (light gray-blue)
Tertiary Background: #F1F5F9 (lighter gray-blue)

Primary Text: #111827 (dark gray)
Secondary Text: #64748B (medium gray)
Tertiary Text: #94A3B8 (light gray)

Primary Accent: #635BFF (purple)
Secondary Accent: #8B5CF6 (lighter purple)
Tertiary Accent: #A78BFA (even lighter purple)

Success: #16A34A (green)
Warning: #F59E0B (amber)
Error: #EF4444 (red)
Info: #3B82F6 (blue)

Border: #E2E8F0 (light border)
Divider: #F1F5F9 (subtle divider)
```

### Typography

- **Font Family**: Inter, Manrope, Plus Jakarta Sans
- **Heading 1**: 32px, 700 weight, -0.02em letter-spacing
- **Heading 2**: 24px, 700 weight, -0.01em letter-spacing
- **Heading 3**: 20px, 600 weight
- **Body Large**: 16px, 400 weight, 1.5 line-height
- **Body Regular**: 14px, 400 weight, 1.5 line-height
- **Body Small**: 12px, 400 weight, 1.5 line-height
- **Label**: 12px, 600 weight

### Spacing System

- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px
- **2xl**: 32px
- **3xl**: 48px
- **4xl**: 64px

### Border Radius

- **sm**: 4px
- **md**: 8px
- **lg**: 12px
- **xl**: 16px
- **2xl**: 20px
- **full**: 9999px

### Shadows

- **sm**: 0 1px 2px 0 rgba(0, 0, 0, 0.05)
- **md**: 0 4px 6px -1px rgba(0, 0, 0, 0.1)
- **lg**: 0 10px 15px -3px rgba(0, 0, 0, 0.1)
- **xl**: 0 20px 25px -5px rgba(0, 0, 0, 0.1)

---

## PAGE STRUCTURE

### 1. LANDING PAGE (`/`)

**Navigation Bar**
- Logo: "Market Trends AI" with icon
- Menu items: Features, How It Works, Pricing, About
- Login button (text)
- Get Started button (primary CTA)
- Sticky with subtle backdrop blur
- Responsive hamburger menu on mobile

**Hero Section**
- Main heading: "Know Your Market Before You Launch"
- Subheading: "Simulate Indian consumer behaviour, understand purchase intent and validate your product strategy with AI-powered market research."
- Two CTAs: "Start Your Simulation" (primary) and "Explore Demo" (secondary)
- Right side: Premium dashboard preview showing:
  - Adoption score card
  - Persona cards
  - Analytics charts
  - Real SaaS interface mockup

**Value Proposition Section**
- Problem statement
- Solution explanation
- 3-4 key benefits with icons

**How It Works Section**
- 3 steps with icons and descriptions
- Step 1: Describe Your Product
- Step 2: Select Your Audience
- Step 3: Get AI Insights

**Features Section**
- 6 feature cards with icons
- Each card: icon, title, description
- Hover effects with subtle lift

**Pricing Preview Section**
- 3 pricing tiers displayed
- Highlight the most popular plan
- Show key features for each

**FAQ Section**
- 6-8 common questions
- Expandable accordion style
- Smooth animations

**CTA Section**
- Final call-to-action
- "Ready to validate your market?"
- Primary button

**Footer**
- Logo and tagline
- 4 columns: Product, Company, Legal, Social
- Copyright notice

---

### 2. AUTHENTICATION PAGES

#### Login Page (`/auth/login`)

**Layout**: Centered card on light background

**Form Fields**:
- Email/Phone input with icon
- Password input with visibility toggle
- Remember me checkbox
- Forgot password link

**Actions**:
- Sign In button (primary)
- Sign Up link (secondary)

**Features**:
- Form validation with Zod
- Error messages below fields
- Loading state on button
- Success notification on login

#### Signup Page (`/auth/signup`)

**Layout**: Centered card with progress indicator

**3-Step Process**:

**Step 1: Contact Information**
- Full name input
- Email or Phone toggle
- Email input OR Phone input
- Next button

**Step 2: OTP Verification**
- Display: "OTP sent to [contact]"
- 6-digit OTP input (numeric only)
- Resend OTP button with countdown
- Back button

**Step 3: Password & Confirmation**
- Password input with strength indicator
- Confirm password input
- Password requirements checklist
- Terms & conditions checkbox
- Create Account button

**Features**:
- Progress bar showing completion
- Form validation at each step
- Error messages
- Loading states
- Success notification

#### Forgot Password Page (`/auth/forgot-password`)

- Email input
- Send Reset Link button
- Back to login link
- Success message after submission

#### Reset Password Page (`/auth/reset-password`)

- New password input
- Confirm password input
- Reset button
- Success message

---

### 3. DASHBOARD LAYOUT

**Overall Structure**:
- Left sidebar: 250px (collapsible)
- Top navigation: 64px
- Main content: flexible
- Responsive on mobile (sidebar becomes drawer)

**Left Sidebar**:
- Logo at top
- Navigation items:
  - Overview (with icon)
  - New Simulation (with icon)
  - My Simulations (with icon)
  - Analytics (with icon)
  - Saved Reports (with icon)
  - Compare Results (with icon)
  - Wallet (with icon)
  - Subscription (with icon)
  - Pricing (with icon)
  - Settings (with icon)
  - Help & Support (with icon)
- Bottom section:
  - User profile card
  - Available credits display
  - Current plan badge
  - Upgrade button

**Top Navigation**:
- Page title on left
- Search bar in center
- Right side:
  - Notifications icon with badge
  - Credit balance display
  - Theme toggle (light/dark)
  - Profile dropdown

**Mobile Sidebar**:
- Hamburger menu icon
- Drawer overlay
- Same navigation items
- Close button

---

### 4. DASHBOARD OVERVIEW (`/dashboard`)

**Welcome Section**:
- Greeting: "Good morning, [Name]"
- Subtext: "Understand your market. Validate your ideas. Make smarter decisions."

**Metric Cards** (4 cards in grid):
1. Total Simulations
   - Icon: BarChart3
   - Value: number
   - Description: "This month"
   - Trend: +X% (if data available)

2. Average Adoption Interest
   - Icon: TrendingUp
   - Value: percentage
   - Description: "Across all simulations"
   - Trend: +X% (if data available)

3. Total Personas Generated
   - Icon: Users
   - Value: number
   - Description: "Synthetic consumers"
   - Trend: +X (if data available)

4. Available Credits
   - Icon: Zap
   - Value: number
   - Description: "Ready to use"
   - Trend: Expiring soon (if applicable)

**Recent Simulations Section**:
- Title: "Recent Simulations"
- Table with columns:
  - Product Name
  - Date
  - Personas
  - Adoption Score
  - Status
  - Actions (View, Compare, Export)
- Show 5 most recent
- "View All" link

**Charts Section** (2 columns on desktop, 1 on mobile):
1. Adoption Interest Trend Chart
   - Line chart showing adoption scores over time
   - X-axis: dates
   - Y-axis: percentage
   - Tooltip on hover

2. Purchase Intent Distribution
   - Pie/Donut chart
   - Categories: Strongly Buy, Likely, Hesitant, Unlikely, Reject
   - Color-coded by decision

**Quick Actions Section**:
- 2 cards:
  1. "Start New Simulation" with icon and description
  2. "View Analytics" with icon and description
- Each card has a button

---

### 5. NEW SIMULATION PAGE (`/new-simulation`)

**Layout**: Multi-step form with progress sidebar

**Left Sidebar** (on desktop):
- Progress indicator
- Step 1: Product Information (with checkmark when complete)
- Step 2: Audience Configuration (with checkmark when complete)
- Step 3: Simulation Settings (with checkmark when complete)
- Step 4: Review & Confirm (with checkmark when complete)
- Progress bar showing overall completion

**Main Content Area**:

#### Step 1: Product Information

**Form Fields**:
- Product Name (text input)
- Product Category (dropdown: Electronics, Fashion, Food, Health, Service, Other)
- Product Description (textarea)
- Product Price (number input with ₹ symbol)
- Product Benefits (textarea)
- Target Problem (textarea)
- Competitor Information (textarea)
- Upload Product Image (file upload with preview)

**Features**:
- All fields required
- Validation messages
- Character count for textareas
- Image preview
- Next button at bottom

#### Step 2: Audience Configuration

**Geography Selection** (card grid):
- Tier 1 Cities (card with icon)
- Tier 2 Cities (card with icon)
- Tier 3 Cities (card with icon)
- Rural Areas (card with icon)
- Multi-select allowed

**Age Group Selection** (card grid):
- 18-24 (card)
- 25-34 (card)
- 35-44 (card)
- 45-54 (card)
- 55+ (card)
- Multi-select allowed

**Income Level Selection** (card grid):
- Below ₹15K (card)
- ₹15K-₹30K (card)
- ₹30K-₹50K (card)
- ₹50K-₹1L (card)
- Above ₹1L (card)
- Multi-select allowed

**Occupation Selection** (card grid):
- Students (card)
- Salaried (card)
- Business Owners (card)
- Freelancers (card)
- Homemakers (card)
- Farmers (card)
- Professionals (card)
- Multi-select allowed

**Features**:
- Cards show selected state with checkmark
- Color change on selection
- At least one selection required per category
- Back and Next buttons

#### Step 3: Simulation Settings

**Form Fields**:
- Number of Personas (slider: 10-100)
- Simulation Depth (dropdown: Basic, Standard, Advanced)
- Additional Filters (multi-select)
- Campaign Details (textarea)

**Display**:
- Required credits calculation
- Available credits display
- Warning if insufficient credits

**Features**:
- Real-time credit calculation
- Validation
- Back and Next buttons

#### Step 4: Review & Confirm

**Summary Cards**:

1. Product Summary
   - Product name
   - Category
   - Price
   - Image thumbnail

2. Audience Summary
   - Selected geographies
   - Selected age groups
   - Selected income levels
   - Selected occupations

3. Simulation Summary
   - Number of personas
   - Simulation depth
   - Required credits
   - Available credits (with warning if insufficient)

**Actions**:
- Back button
- Start Simulation button (disabled if insufficient credits)
- Cancel button

---

### 6. SIMULATION PROCESSING PAGE (`/simulation/[id]/processing`)

**Layout**: Centered card with animation

**Display**:
- Product name
- Simulation progress indicator

**Processing Stages** (shown sequentially):
1. Validating product information ✓
2. Preparing audience segments ✓
3. Generating synthetic consumer personas (in progress)
4. Analysing purchase intent (pending)
5. Calculating audience insights (pending)
6. Preparing final report (pending)

**Features**:
- Checkmark when stage completes
- Spinner for current stage
- Subtle animations
- Cancel button (if supported)
- Estimated time remaining
- Error handling with retry option

---

### 7. SIMULATION RESULTS PAGE (`/simulation/[id]/results`)

**Header Section**:
- Product name
- Simulation date
- Audience summary (e.g., "Tier 1 Cities, 25-34 age group")
- Persona count
- Download Report button
- Compare Simulation button

**Metric Cards** (4 cards):
1. Adoption Interest
   - Large percentage value
   - Color-coded (green if high, amber if medium, red if low)
   - Trend indicator

2. Purchase Intent
   - Percentage value
   - Color-coded
   - Trend indicator

3. Positive Sentiment
   - Percentage value
   - Color-coded
   - Trend indicator

4. Price Acceptance
   - Percentage value
   - Color-coded
   - Trend indicator

**Charts Section** (2 columns on desktop):

1. Purchase Decision Distribution
   - Pie chart
   - Categories: Strongly Buy (green), Likely (light green), Hesitant (amber), Unlikely (orange), Reject (red)
   - Tooltip on hover

2. Age-wise Interest
   - Bar chart
   - X-axis: age groups
   - Y-axis: adoption percentage
   - Tooltip on hover

3. Income-wise Interest
   - Bar chart
   - X-axis: income levels
   - Y-axis: adoption percentage

4. City Tier Comparison
   - Bar chart
   - X-axis: city tiers
   - Y-axis: adoption percentage

5. Sentiment Distribution
   - Horizontal bar chart
   - Categories: Very Positive, Positive, Neutral, Negative, Very Negative

**Persona Cards Section**:
- Title: "Synthetic Consumer Personas"
- Grid of persona cards (3 columns on desktop, 1 on mobile)

**Each Persona Card**:
- Avatar (initials or icon)
- Name
- Age
- City
- Occupation
- Monthly Income
- Decision Badge (color-coded: green for Buy, amber for Hesitant, red for Reject)
- Price Sensitivity (Low/Medium/High)
- Purchase Motivation (text)
- Main Objection (text)
- AI Explanation (expandable)

**Insights Section**:

1. Top 3 Objections
   - List with percentages
   - Color-coded by frequency

2. Purchase Motivations
   - List with percentages
   - Color-coded by frequency

3. Pricing Recommendations
   - Suggested price range
   - Price sensitivity analysis
   - Recommendation text

4. Product Improvement Suggestions
   - List of suggestions
   - Priority level for each

5. Marketing Campaign Recommendations
   - List of recommendations
   - Target audience for each

6. Best Audience Segments
   - List of segments with adoption scores
   - Color-coded by performance

**Actions**:
- Download Report button (PDF/CSV)
- Compare with another simulation button
- Re-run simulation button
- Back to simulations button

---

### 8. SIMULATION HISTORY PAGE (`/simulations`)

**Header**:
- Title: "My Simulations"
- Search bar
- Filter button
- Sort dropdown

**Filters**:
- Date range
- Status (Completed, Processing, Failed)
- Adoption score range
- Audience type

**Display Options**:
- Card view (default)
- Table view

**Card View**:
- Grid of simulation cards
- Each card shows:
  - Product name
  - Date
  - Persona count
  - Adoption score (with color)
  - Status badge
  - Audience type
  - Action buttons: View, Compare, Export, Delete

**Table View**:
- Columns: Product, Date, Personas, Adoption, Status, Audience, Actions
- Sortable columns
- Pagination

**Empty State**:
- Icon
- Message: "No simulations yet"
- "Create your first simulation" button

---

### 9. ANALYTICS PAGE (`/analytics`)

**Header**:
- Title: "Analytics"
- Date range picker

**Summary Cards** (4 cards):
1. Total Simulations
2. Average Adoption Score
3. Total Personas Generated
4. Success Rate

**Charts**:

1. Simulations Over Time
   - Line chart
   - X-axis: dates
   - Y-axis: count

2. Adoption Score Trends
   - Line chart
   - X-axis: dates
   - Y-axis: percentage

3. Purchase Intent Trends
   - Line chart
   - X-axis: dates
   - Y-axis: percentage

4. Audience Performance
   - Bar chart
   - X-axis: audience segments
   - Y-axis: adoption score

5. Top Objections
   - Horizontal bar chart
   - X-axis: objection type
   - Y-axis: frequency

6. Sentiment Analysis
   - Pie chart
   - Categories: Positive, Neutral, Negative

**Features**:
- Date range filter affects all charts
- Tooltip on hover
- Export data button

---

### 10. WALLET PAGE (`/wallet`)

**Header**:
- Title: "Wallet & Credits"

**Credit Summary Cards** (4 cards):
1. Available Credits
   - Large number
   - "Ready to use"

2. Top-up Credits
   - Number
   - "From purchases"

3. Total Credits
   - Number
   - "Lifetime total"

4. Used Credits
   - Number
   - "This month"

**Expiring Credits Alert** (if applicable):
- Warning banner
- "X credits expiring on [date]"

**Transaction History**:
- Title: "Transaction History"
- Table with columns:
  - Date
  - Description
  - Type (Purchase, Usage, Refund, Bonus)
  - Credits (+ or -)
  - Status (Completed, Pending, Failed)
- Pagination
- Filter by type

**Empty State**:
- Icon
- Message: "No transactions yet"

---

### 11. SUBSCRIPTION PAGE (`/subscription`)

**Current Plan Card**:
- Plan name (e.g., "Professional")
- Plan expiry date
- Remaining credits
- Usage limits
- Renewal information
- Cancel subscription button

**Plan Features**:
- List of included features
- Usage limits
- Support level

**Upgrade Options**:
- Show other available plans
- Highlight upgrade benefits
- Upgrade button for each plan

**Billing History**:
- Table with columns:
  - Date
  - Plan
  - Amount
  - Status
  - Invoice link

---

### 12. PRICING PAGE (`/pricing`)

**Header**:
- Title: "Simple, Transparent Pricing"
- Subtext: "Choose the plan that fits your needs"

**Pricing Cards** (5 cards in responsive grid):

1. **Weekly Trial**
   - ₹499
   - 7 days
   - 5 credits
   - 25 personas/run
   - 3 runs/day
   - Features list
   - "Start Trial" button

2. **Monthly**
   - ₹1,499
   - 30 days
   - 25 credits
   - 50 personas/run
   - 10 runs/day
   - Features list
   - "Get Started" button

3. **3 Months**
   - ₹3,799
   - 90 days
   - 85 credits
   - 50 personas/run
   - 15 runs/day
   - Features list
   - "Get Started" button

4. **6 Months**
   - ₹6,749
   - 180 days
   - 180 credits
   - 50 personas/run
   - 20 runs/day
   - Features list
   - "Get Started" button

5. **1 Year** (Most Popular - highlighted)
   - ₹11,699
   - 365 days
   - Unlimited credits (fair usage)
   - 100 personas/run
   - 15 runs/day
   - 450 runs/month
   - Free PDF/CSV exports
   - Features list
   - "Get Started" button

**Features**:
- Popular plan has different styling (border, shadow, scale)
- Feature comparison table below cards
- FAQ section
- Money-back guarantee notice

---

### 13. SETTINGS PAGE (`/settings`)

**Sidebar Navigation**:
- Account
- Notifications
- Billing
- Security
- Preferences
- Help & Support

**Account Settings**:
- Profile picture upload
- Name
- Email
- Phone
- Bio
- Save button

**Notification Settings**:
- Email notifications toggle
- Simulation complete notification
- Weekly digest toggle
- Marketing emails toggle

**Billing Settings**:
- Payment method
- Billing address
- Invoice preferences

**Security Settings**:
- Change password
- Two-factor authentication
- Active sessions
- Logout all devices

**Preferences**:
- Theme (Light/Dark/Auto)
- Language
- Timezone

---

### 14. ADMIN DASHBOARD (`/admin`)

**Admin Sidebar Navigation**:
- Overview
- Users
- Subscriptions
- Payments
- Top-ups
- Simulations
- Refunds
- AI Usage
- Revenue
- Settings
- Audit Logs

**Admin Overview**:
- Total Users (card)
- Active Subscribers (card)
- Total Revenue (card)
- Total Simulations (card)
- Failed Simulations (card)
- AI API Usage (card)

**Users Management**:
- Table with columns: Name, Email, Plan, Status, Created, Actions
- Search and filter
- User detail drawer on click
- Suspend/Activate user options

**Subscriptions Management**:
- Table with columns: User, Plan, Status, Expiry, Amount, Actions
- Filter by status
- Extend/Cancel subscription options

**Payments Management**:
- Table with columns: Date, User, Amount, Status, Method, Actions
- Filter by status
- Refund option

**Simulations Management**:
- Table with columns: Product, User, Status, Personas, Date, Actions
- Filter by status
- View details option

---

## COMPONENT SPECIFICATIONS

### Buttons

**Primary Button**:
- Background: #635BFF
- Text: white
- Padding: 10px 20px
- Border radius: 8px
- Hover: darker shade
- Active: even darker
- Disabled: gray with opacity

**Secondary Button**:
- Background: transparent
- Border: 1px solid #E2E8F0
- Text: #111827
- Hover: light background

**Tertiary Button**:
- Background: transparent
- Text: #635BFF
- Hover: light purple background

### Input Fields

- Border: 1px solid #E2E8F0
- Border radius: 8px
- Padding: 10px 12px
- Focus: border color #635BFF, shadow
- Error: border color #EF4444
- Disabled: gray background, opacity

### Cards

- Background: white
- Border: 1px solid #E2E8F0
- Border radius: 12px
- Padding: 16px
- Shadow: subtle
- Hover: slight lift and shadow increase

### Tables

- Header background: #F8FAFC
- Row hover: #F1F5F9
- Border: 1px solid #E2E8F0
- Padding: 12px
- Sortable columns with icon

### Modals

- Overlay: semi-transparent black
- Card: white background
- Border radius: 12px
- Shadow: large
- Close button: top right
- Smooth fade-in animation

### Dropdowns

- Background: white
- Border: 1px solid #E2E8F0
- Items: 12px padding
- Hover: light background
- Selected: checkmark and highlight

### Badges

- Success: green background, green text
- Warning: amber background, amber text
- Error: red background, red text
- Info: blue background, blue text
- Neutral: gray background, gray text

---

## RESPONSIVE DESIGN

### Breakpoints

- Mobile: 375px
- Tablet: 768px
- Desktop: 1024px
- Large: 1440px

### Mobile Adjustments

- Sidebar becomes drawer
- Cards stack vertically
- Tables become card view
- Charts resize appropriately
- Modals full-screen
- Buttons full-width in forms

### Tablet Adjustments

- 2-column layouts
- Sidebar visible but narrower
- Charts side-by-side

### Desktop

- Full layout as designed
- 3+ column layouts
- Sidebar always visible

---

## ANIMATIONS & INTERACTIONS

### Page Transitions

- Fade in: 200ms
- Slide in from left: 300ms

### Button Interactions

- Hover: scale 1.02, shadow increase
- Active: scale 0.98
- Loading: spinner animation

### Card Interactions

- Hover: lift up 4px, shadow increase
- Click: slight scale down

### Modal Animations

- Fade in: 200ms
- Scale from center: 200ms

### Chart Animations

- Entrance: 500ms
- Data update: 300ms

### Skeleton Loading

- Pulse animation: 1.5s loop
- Placeholder cards while loading

---

## FORM VALIDATION

### Real-time Validation

- Email: valid email format
- Phone: 10 digits, Indian format
- Password: min 8 chars, uppercase, lowercase, number, special char
- Name: min 2 chars, max 50 chars
- Number fields: positive integers only

### Error Messages

- Display below field
- Red text color
- Icon: X or alert icon
- Clear and specific message

### Success States

- Green checkmark
- Success message
- Toast notification on form submit

---

## ACCESSIBILITY

- Semantic HTML
- Keyboard navigation
- Focus indicators
- ARIA labels
- Alt text for images
- Color contrast: WCAG AA minimum
- Reduced motion support

---

## PERFORMANCE

- Lazy load images
- Code splitting by route
- Optimize bundle size
- Cache API responses
- Debounce search inputs
- Virtualize long lists

---

## ERROR HANDLING

### API Errors

- Display user-friendly message
- Retry button
- Log error for debugging
- Fallback UI

### Network Errors

- Offline indicator
- Retry option
- Queue requests when online

### Validation Errors

- Field-level error messages
- Form-level summary
- Highlight invalid fields

---

## EMPTY STATES

- Icon
- Heading
- Description
- CTA button
- Illustration (optional)

---

## LOADING STATES

- Skeleton screens
- Spinner with message
- Progress indicator for long operations
- Estimated time remaining

---

## SUCCESS STATES

- Toast notification
- Success icon
- Confirmation message
- Auto-dismiss after 3 seconds

---

## BACKEND INTEGRATION

### API Base URL

```
VITE_API_BASE_URL=http://localhost:5000/api
```

### API Endpoints

- POST /auth/send-otp
- POST /auth/signup
- POST /auth/login
- POST /auth/refresh-token
- POST /auth/logout
- GET /dashboard/overview
- POST /simulations
- GET /simulations
- GET /simulations/:id
- GET /simulations/:id/results
- GET /analytics
- GET /wallet
- GET /subscription
- GET /pricing
- (Admin endpoints)

### Authentication

- JWT tokens in localStorage
- Refresh token in httpOnly cookie
- Authorization header: Bearer {token}
- Auto-refresh on 401 response

---

## TESTING CHECKLIST

- [ ] All pages render correctly
- [ ] All buttons are clickable
- [ ] All forms validate
- [ ] All dropdowns work
- [ ] All modals open/close
- [ ] Navigation works
- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] API integration works
- [ ] Error states display
- [ ] Loading states display
- [ ] Success states display
- [ ] No console errors
- [ ] No TypeScript errors
- [ ] Build succeeds
- [ ] Performance is good

---

## FINAL DELIVERABLES

1. ✅ Landing page
2. ✅ Authentication pages (login, signup, forgot password, reset password)
3. ✅ Dashboard layout with sidebar
4. ✅ Dashboard overview
5. ✅ New simulation page (4-step form)
6. ✅ Simulation processing page
7. ✅ Simulation results page
8. ✅ Simulation history page
9. ✅ Analytics page
10. ✅ Wallet page
11. ✅ Subscription page
12. ✅ Pricing page
13. ✅ Settings page
14. ✅ Admin dashboard
15. ✅ Responsive design
16. ✅ Backend integration
17. ✅ Error handling
18. ✅ Loading states
19. ✅ Success states
20. ✅ Accessibility

---

## DESIGN PRINCIPLES

1. **Clarity**: Every element has a clear purpose
2. **Consistency**: Same patterns used throughout
3. **Hierarchy**: Important elements are prominent
4. **Simplicity**: Remove unnecessary elements
5. **Feedback**: User actions have clear feedback
6. **Efficiency**: Minimize clicks to accomplish tasks
7. **Aesthetics**: Beautiful and professional appearance
8. **Accessibility**: Usable by everyone
9. **Performance**: Fast and responsive
10. **Reliability**: Handles errors gracefully

---

## NOTES

- Use real data from backend APIs
- Do not hardcode user data
- Do not use fake simulations
- Do not use placeholder images
- Do not use generic templates
- Create a unique design system
- Focus on visual quality
- Test thoroughly before deployment
- Document all components
- Keep code maintainable

---

**This prompt creates a premium, production-quality SaaS frontend for Market Trends AI that feels professional, modern, and elegant.**
