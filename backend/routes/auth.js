const express = require("express");
const passport = require("passport");
const router = express.Router();

// Start OAuth flow
router.get("/google", passport.authenticate("google", {//logic for asking the user every time for the account
  scope: ["profile", "email"],
  prompt: "select_account" // 🔁 Always ask user to choose account
}));


// Handle callback from Google
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    successRedirect: process.env.FRONTEND_URL + "/dashboard", // e.g., React route
  })
);

// Logout
router.get('/logout', (req, res) => {
  // Passport logout
  req.logout(err => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).send('Logout failed');//when from frontend it will call the /logout route then it will trigger the action
    }

    // Destroy the session
    req.session.destroy((err) => {
      if (err) {
        console.error('Session destroy error:', err);
        return res.status(500).send('Session destruction failed');
      }

      // Clear the cookie
      res.clearCookie('connect.sid', { path: '/' });

      // Redirect to frontend homepage
      res.redirect(''); // Your frontend URL
    });
  });
});


// Get logged-in user
// routes/auth.js
router.get("/user", (req, res) => {
  if (req.user) {
    res.json({
      name: req.user.displayName,
      email: req.user.emails[0].value,
      picture: req.user.photos[0].value, // 👈 Google profile picture
    });
  } else {
    res.status(401).json({ message: "Not authenticated" });
  }
});

module.exports = router;