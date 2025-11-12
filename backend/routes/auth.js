const express = require("express");
const passport = require("passport");
const router = express.Router();

// Start OAuth flow for signup
router.get("/google/signup", (req, res, next) => {
  req.session.authMode = 'signup'; // Store mode in session
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account"
  })(req, res, next);
});

// Start OAuth flow for login
router.get("/google/login", (req, res, next) => {
  req.session.authMode = 'login'; // Store mode in session
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account"
  })(req, res, next);
});

// Legacy route for backward compatibility (defaults to login)
router.get("/google", (req, res, next) => {
  req.session.authMode = 'login'; // Default to login
  passport.authenticate("google", {
    scope: ["profile", "email"],
    prompt: "select_account"
  })(req, res, next);
});


// Handle callback from Google
router.get(
  "/google/callback",
  (req, res, next) => {
    passport.authenticate("google", (err, user, info) => {
      if (err) {
        console.error("Auth error:", err);
        return res.redirect(`${process.env.FRONTEND_URL || "http://localhost:5173"}?error=auth_failed`);
      }
      
      if (!user) {
        // Authentication failed - user doesn't exist or already exists
        const message = info?.message || "Authentication failed";
        const errorType = message.includes("already exists") ? "duplicate_signup" : "user_not_found";
        return res.redirect(`${process.env.FRONTEND_URL || "http://localhost:5173"}?error=${errorType}&message=${encodeURIComponent(message)}`);
      }
      
      // Log the user in
      req.logIn(user, (err) => {
        if (err) {
          console.error("Login error:", err);
          return res.redirect(`${process.env.FRONTEND_URL || "http://localhost:5173"}?error=login_failed`);
        }
        
        // Successful authentication
        return res.redirect(`${process.env.FRONTEND_URL || "http://localhost:5173"}?auth=success`);
      });
    })(req, res, next);
  }
);

// Logout
router.get('/logout', (req, res) => {
  // Passport logout
  req.logout((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({ error: 'Logout failed' });
    }

    // Destroy the session
    req.session.destroy((err) => {
      if (err) {
        console.error('Session destroy error:', err);
        return res.status(500).json({ error: 'Session destruction failed' });
      }

      // Clear the cookie
      res.clearCookie('connect.sid', { path: '/' });

      // Return JSON response instead of redirect for API calls
      res.json({ message: 'Logged out successfully' });
    });
  });
});


// Get logged-in user
router.get("/user", (req, res) => {
  if (req.user) {
    res.json({
      id: req.user._id,
      name: req.user.displayName,
      email: req.user.email,
      picture: req.user.picture,
    });
  } else {
    res.status(401).json({ message: "Not authenticated" });
  }
});

module.exports = router;
