const express = require("express");
const session = require("express-session");
const passport = require("passport");
const cors = require("cors");
require("dotenv").config(); // Load environment variables
const connectDB = require("./config/database"); // MongoDB connection
require("./config/passport"); // Load Google OAuth strategy

// Connect to MongoDB
connectDB();

const app = express();

// Enable CORS for your frontend
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
app.use(cors({ origin: FRONTEND_URL, credentials: true }));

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
// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", require("./routes/auth"));
app.use("/api/chat", require("./routes/chat"));
app.use("/api/history", require("./routes/history"));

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
  console.log(`server is running on http://localhost:${PORT}`);
});

























































