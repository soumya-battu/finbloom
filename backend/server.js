const express = require("express");
const session = require("express-session");
const passport = require("passport");
const cors = require("cors");
require("dotenv").config(); // Load environment variables
require("./config/passport"); // Load Google OAuth strategy

const app = express();

// Enable CORS for your frontend
app.use(
  cors({
    origin: process.env.FRONTEND_URL, // e.g., http://localhost:3000
    credentials: true, // Allow cookies/session
  })
);

// Set up session middleware
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false, // better security
    cookie: {
      maxAge: 1000 * 60 * 15, // ⏰ 15 minutes (in milliseconds)
      httpOnly: true,
      secure: false, // change to true in production with HTTPS
      sameSite: "lax"
    }
  })
);

// Initialize Passport.js
app.use(passport.initialize());
app.use(passport.session());
app.get('/', (req, res) => {
  res.send('✅ Backend is live and running!');
});
// Routes
app.use("/auth", require("./routes/auth"));

// Optional route to check if user is logged in
app.get("/auth/user", (req, res) => {
  if (req.user) {
    res.json(req.user);
  } else {
    res.status(401).json({ message: "Not authenticated" });
  }
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`https://finbloom-kmit.vercel.app`);
});

























































