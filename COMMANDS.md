# 🚀 Commands Reference

## Start Backend

```bash
cd backend
npm run dev
```

**Output:**
```
✓ Server running on http://localhost:5000
✓ API docs available at http://localhost:5000/api-docs
```

## Start Frontend

```bash
cd frontend
npm run dev
```

**Output:**
```
✓ Frontend running on http://localhost:3000
✓ Open http://localhost:3000 in browser
```

## Access Application

### Home Page
```
http://localhost:3000
```

### Signup (with OTP)
```
http://localhost:3000/signup
```

### Login
```
http://localhost:3000/login
```

### Dashboard
```
http://localhost:3000/dashboard
```

### Pricing
```
http://localhost:3000/pricing
```

### New Simulation
```
http://localhost:3000/new-simulation
```

## API Endpoints

### Send OTP
```bash
curl -X POST http://localhost:5000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```

### Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"test@example.com",
    "password":"SecurePass123!",
    "otp":"123456"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"SecurePass123!"
  }'
```

## Environment Setup

### Backend .env
```bash
cat > backend/.env << EOF
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
TWILIO_ACCOUNT_SID=your-sid
TWILIO_AUTH_TOKEN=your-token
TWILIO_PHONE_NUMBER=+1234567890
MONGODB_URI=your-mongodb-uri
NODE_ENV=development
EOF
```

### Frontend .env.local
```bash
cat > frontend/.env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:5000/api
EOF
```

## Install Dependencies

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Build for Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

## Development Tools

### View Backend Logs
```bash
cd backend
npm run dev
# Logs appear in terminal
```

### View Frontend Logs
```bash
cd frontend
npm run dev
# Logs appear in terminal
```

### Database Connection
```bash
# MongoDB Atlas
# Connection string in .env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
```

## Testing

### Test Signup Flow
1. Open http://localhost:3000/signup
2. Enter name
3. Choose email or phone
4. Click "Send OTP"
5. Check console for OTP (in development)
6. Enter OTP
7. Create password
8. Click "Create Account"

### Test Login Flow
1. Open http://localhost:3000/login
2. Enter email/phone
3. Enter password
4. Click "Sign In"

### Test Dashboard
1. Login first
2. Open http://localhost:3000/dashboard
3. View statistics
4. Check recent simulations

## Troubleshooting

### Port Already in Use
```bash
# Windows
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Clear Cache
```bash
# Frontend
rm -rf frontend/.next

# Backend
rm -rf backend/node_modules
npm install
```

### Reset Database
```bash
# Delete all collections in MongoDB Atlas
# Or create new database
```

## Useful Links

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **API Docs**: http://localhost:5000/api-docs
- **MongoDB Atlas**: https://www.mongodb.com/cloud/atlas
- **Postman**: https://www.postman.com/

## Documentation Files

- `QUICK_START.md` - Getting started guide
- `PHASE_2_IMPLEMENTATION.md` - Phase 2 details
- `COMPLETE_SUMMARY.md` - Full summary
- `COMPLETION_REPORT.md` - Project status
- `UI_ENHANCEMENTS.md` - UI improvements

## Quick Checklist

- [ ] Backend running on 5000
- [ ] Frontend running on 3000
- [ ] MongoDB connected
- [ ] Email configured
- [ ] Home page loads
- [ ] Signup works
- [ ] Login works
- [ ] Dashboard accessible

## Next Steps

1. Configure email/SMS
2. Test OTP flow
3. Test authentication
4. Implement Phase 3 (Wallet)
5. Add payment integration
6. Deploy to production

---

**Happy Coding! 🚀**
