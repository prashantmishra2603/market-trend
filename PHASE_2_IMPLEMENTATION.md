# Phase 2: Authentication & OTP Implementation

## Overview
Phase 2 implements complete authentication system with OTP verification, JWT tokens, and user management.

## Backend Implementation

### 1. Authentication Routes (`/src/modules/auth/auth.routes.ts`)
- **POST /auth/send-otp** - Send OTP via email or SMS
- **POST /auth/signup** - Register new user with OTP verification
- **POST /auth/login** - Login with email/phone and password
- **POST /auth/refresh-token** - Refresh access token
- **POST /auth/logout** - Logout user

### 2. OTP Service (`/src/services/otp.service.ts`)
- Send OTP via email (Gmail SMTP)
- Send OTP via SMS (Twilio)
- Generate random 6-digit OTP
- Verify OTP code

### 3. Auth Validators (`/src/validators/auth.validator.ts`)
- Email validation
- Phone validation (Indian format)
- Password strength validation
- Name validation

### 4. User Model Updates
```typescript
interface User {
  _id: ObjectId;
  name: string;
  email?: string;
  phone?: string;
  password: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: Date;
  updatedAt: Date;
}
```

### 5. OTP Model
```typescript
interface OTP {
  _id: ObjectId;
  email?: string;
  phone?: string;
  otp: string; // hashed
  expiresAt: Date;
  attempts: number;
  createdAt: Date;
}
```

## Frontend Implementation

### 1. Updated Signup Page with OTP
- Step 1: Enter email/phone
- Step 2: Verify OTP
- Step 3: Create account

### 2. Updated Login Page
- Email/phone login
- Password verification
- Remember me option

### 3. Auth Service (`/lib/auth.service.ts`)
- sendOTP()
- signup()
- login()
- logout()
- refreshToken()
- getAccessToken()
- isAuthenticated()

## Environment Variables Required

### Backend (.env)
```
JWT_SECRET=your-jwt-secret-key
JWT_REFRESH_SECRET=your-refresh-secret-key
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=your-app-password
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=+1234567890
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Security Features

1. **Password Hashing** - bcryptjs with salt rounds
2. **JWT Tokens** - Access token (15m) + Refresh token (7d)
3. **OTP Expiration** - 10 minutes validity
4. **OTP Attempts** - Max 3 attempts before expiration
5. **Rate Limiting** - Prevent brute force attacks
6. **HTTPS Only** - Secure cookies in production
7. **CORS Protection** - Whitelist allowed origins

## API Response Format

### Success Response
```json
{
  "message": "Login successful",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "accessToken": "jwt_token"
}
```

### Error Response
```json
{
  "error": "Invalid credentials"
}
```

## Testing Checklist

- [ ] Send OTP via email
- [ ] Send OTP via SMS
- [ ] Verify OTP with correct code
- [ ] Reject OTP with wrong code
- [ ] Reject expired OTP
- [ ] Signup with valid data
- [ ] Reject signup with invalid email
- [ ] Reject signup with weak password
- [ ] Login with correct credentials
- [ ] Reject login with wrong password
- [ ] Refresh token functionality
- [ ] Logout clears tokens
- [ ] Protected routes require auth

## Next Steps

1. Install required packages:
   ```bash
   npm install bcryptjs jsonwebtoken nodemailer twilio
   ```

2. Configure email service (Gmail):
   - Enable 2FA on Gmail
   - Generate app password
   - Add to .env

3. Configure SMS service (Twilio):
   - Create Twilio account
   - Get Account SID and Auth Token
   - Add to .env

4. Implement middleware for protected routes

5. Add refresh token rotation

6. Implement rate limiting

## File Structure

```
backend/
├── src/
│   ├── modules/
│   │   ├── auth/
│   │   │   └── auth.routes.ts (NEW)
│   │   ├── users/
│   │   │   └── user.model.ts (UPDATED)
│   │   └── otp/
│   │       └── otp.model.ts (UPDATED)
│   ├── services/
│   │   └── otp.service.ts (NEW)
│   └── validators/
│       └── auth.validator.ts (NEW)

frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx (UPDATED)
│   │   └── signup/
│   │       └── page.tsx (UPDATED)
├── lib/
│   └── auth.service.ts (NEW)
```

## Implementation Status

- ✅ Backend auth routes created
- ✅ OTP service created
- ✅ Auth validators created
- ✅ Frontend auth service created
- ✅ UI pages updated
- ⏳ Database integration pending
- ⏳ Email/SMS configuration pending
- ⏳ Protected routes middleware pending
- ⏳ Testing pending
