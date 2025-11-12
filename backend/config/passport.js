const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");
require("dotenv").config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
      passReqToCallback: true, // Allow access to req object
    },
    async function (req, accessToken, refreshToken, profile, done) {
      try {
        const isSignup = req.session?.authMode === 'signup'; // Check if this is a signup request
        
        // Clear authMode from session after reading
        if (req.session) {
          delete req.session.authMode;
        }
        
        // Check if user already exists
        let user = await User.findOne({ googleId: profile.id });
        
        if (isSignup) {
          // Signup flow
          if (user) {
            // User already exists, prevent duplicate signup
            return done(null, false, { message: 'User already exists. Please login instead.' });
          }
          
          // Create new user
          user = await User.create({
            googleId: profile.id,
            displayName: profile.displayName,
            email: profile.emails[0].value,
            picture: profile.photos[0]?.value,
            isSignedUp: true,
            lastLogin: new Date(),
          });
        } else {
          // Login flow
          if (!user) {
            // User doesn't exist, must signup first
            return done(null, false, { message: 'User not found. Please signup first.' });
          }
          
          // Update last login
          user.lastLogin = new Date();
          await user.save();
        }
        
        return done(null, user);
      } catch (error) {
        console.error('Passport strategy error:', error);
        return done(error, null);
      }
    }
  )
);

// Session handling - serialize user ID
passport.serializeUser((user, done) => {
  done(null, user._id || user.id);
});

// Deserialize user from database
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});