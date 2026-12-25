require('dotenv').config();

const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(morgan('dev'));

// Session setup
app.use(session({
  secret: process.env.JWT_ACCESS_SECRET || 'market-trends-ai-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  }
}));

// Passport initialization
app.use(passport.initialize());
app.use(passport.session());

// Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/auth/google/callback'
},
(accessToken, refreshToken, profile, done) => {
  // Here we would typically verify the user in the database
  // For now, serialize the profile
  return done(null, { 
    id: profile.id, 
    displayName: profile.displayName, 
    email: profile.emails[0].value,
    photo: profile.photos[0].value 
  });
}));

// Serialize and deserialize user
passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    uptime: process.uptime()
  });
});

// Google Auth routes
app.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => {
    // Successful authentication
    res.redirect('/dashboard');
  }
);

// Dashboard route (protected)
app.get('/dashboard', (req, res) => {
  if (!req.user) {
    return res.redirect('/auth/google');
  }
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Market Trends AI - Dashboard</title>
      <link href="https://cdn.jsdelivr.net/npm/tailwindcss@4.0.0/dist/tailwind.min.css" rel="stylesheet">
    </head>
    <body class="bg-bg font-sans min-h-screen">
      <div class="max-w-4xl mx-auto p-6">
        <div class="card p-6 mb-6">
          <h1 class="text-2xl font-bold text-white mb-4">Welcome, ${req.user.displayName}</h1>
          <p class="text-muted-soft">Market Trends AI Dashboard</p>
          <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="card p-4">
              <h3 class="text-semibold text-white">Available Credits</h3>
              <p class="text-3xl font-bold text-accent">5</p>
            </div>
            <div class="card p-4">
              <h3 class="text-semibold text-white">Subscription</h3>
              <p class="text-lg text-muted-soft">Monthly (₹1,499)</p>
            </div>
          </div>
          <div>
            <a href="/api/simulations" class="btn-primary w-full">Start New Simulation</a>
            <a href="/auth/logout" class="btn-secondary w-full mt-2">Logout</a>
          </div>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Logout route
app.get('/auth/logout', (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});