# Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js 24+
- npm 11+
- MongoDB Atlas account
- Redis instance (optional for Phase 3)

### Installation

#### 1. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Add these to .env:
JWT_SECRET=your-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASSWORD=your-app-password
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=+1234567890
MONGODB_URI=your-mongodb-connection-string
NODE_ENV=development

# Start backend
npm run dev
# Backend runs on http://localhost:5000
```

#### 2. Frontend Setup
```bash
cd frontend
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > .env.local

# Start frontend
npm run dev
# Frontend runs on http://localhost:3000 or 3001
```

## 📱 Testing the Application

### 1. Visit Home Page
```
http://localhost:3000
```
- View features
- Check pricing
- See how it works

### 2. Test Signup with OTP
```
http://localhost:3000/signup
```
- Enter name
- Choose email or phone
- Click "Send OTP"
- Enter OTP (check console for test OTP)
- Create password
- Click "Create Account"

### 3. Test Login
```
http://localhost:3000/login
```
- Enter email/phone
- Enter password
- Click "Sign In"

### 4. View Dashboard
```
http://localhost:3000/dashboard
```
- View statistics
- See recent simulations
- Create new simulation

### 5. Check Pricing
```
http://localhost:3000/pricing
```
- View pricing plans
- Read FAQ
- Choose plan

### 6. Create Simulation
```
http://localhost:3000/new-simulation
```
- Fill product details
- Select target audience
- Review and launch

## 🔧 Configuration

### Email Setup (Gmail)
1. Enable 2-Factor Authentication on Gmail
2. Generate App Password
3. Add to .env:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   ```

### SMS Setup (Twilio)
1. Create Twilio account
2. Get Account SID and Auth Token
3. Get phone number
4. Add to .env:
   ```
   TWILIO_ACCOUNT_SID=your-sid
   TWILIO_AUTH_TOKEN=your-token
   TWILIO_PHONE_NUMBER=+1234567890
   ```

### Database Setup (MongoDB)
1. Create MongoDB Atlas account
2. Create cluster
3. Get connection string
4. Add to .env:
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
   ```

## 📝 API Endpoints

### Authentication
```
POST /api/auth/send-otp
- Body: { email?: string, phone?: string }
- Response: { message, contact }

POST /api/auth/signup
- Body: { name, email?, phone?, password, otp }
- Response: { message, user, accessToken }

POST /api/auth/login
- Body: { email?, phone?, password }
- Response: { message, user, accessToken }

POST /api/auth/refresh-token
- Response: { accessToken }

POST /api/auth/logout
- Response: { message }
```

## 🧪 Testing with Postman

### 1. Send OTP
```
POST http://localhost:5000/api/auth/send-otp
Content-Type: application/json

{
  "email": "test@example.com"
}
```

### 2. Signup
```
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "test@example.com",
  "password": "SecurePass123!",
  "otp": "123456"
}
```

### 3. Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "SecurePass123!"
}
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
taskkill /PID <PID> /F

# Or use different port
npm run dev -- -p 3001
```

### MongoDB Connection Error
- Check connection string in .env
- Ensure IP is whitelisted in MongoDB Atlas
- Verify database name is correct

### Email Not Sending
- Check Gmail app password
- Enable "Less secure app access" if needed
- Check spam folder

### OTP Not Received
- Check Twilio credentials
- Verify phone number format
- Check SMS logs in Twilio dashboard

## 📚 Documentation

- [Phase 2 Implementation](./PHASE_2_IMPLEMENTATION.md)
- [Complete Summary](./COMPLETE_SUMMARY.md)
- [README](./README.md)

## 🎯 Next Steps

1. **Test all pages** - Verify UI looks good
2. **Test authentication** - Try signup and login
3. **Configure email/SMS** - Set up OTP delivery
4. **Test OTP flow** - Verify OTP verification works
5. **Test dashboard** - Check protected routes
6. **Phase 3** - Implement wallet and payments

## 💡 Tips

- Use browser DevTools to check network requests
- Check console for error messages
- Use Postman to test API endpoints
- Check backend logs for debugging
- Use MongoDB Compass to view database

## 📞 Support

For issues or questions:
1. Check error messages in console
2. Review backend logs
3. Check API responses in Postman
4. Verify environment variables
5. Check database connection

## ✅ Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000/3001
- [ ] MongoDB connected
- [ ] Email configured
- [ ] SMS configured (optional)
- [ ] Home page loads
- [ ] Signup page works
- [ ] Login page works
- [ ] Dashboard accessible
- [ ] OTP flow working

Happy coding! 🚀
