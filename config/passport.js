const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/user');

// Configure Google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
    state: true
},
async function(accessToken, refreshToken, profile, done) {
    try {
        // Find or create the Google user
        let user = await User.findOneAndUpdate(
            {
                provider: 'google',
                providerId: profile.id
            },
            {
                $set: {
                    displayName: profile.displayName
                }
            },
            {
                upsert: true,
                new: true,
                runValidators: true
            }
        );

        return done(null, user);
    }
    catch(err) {
        return done(err);
    }
}));

// Store the user's ID in the session
passport.serializeUser(function(user, done) {
    done(null, user.id);
});

// Retrieve the authenticated user from MongoDB
passport.deserializeUser(async function(id, done) {
    try {
        const user = await User.findById(id);
        done(null, user || false);
    }
    catch(err) {
        done(err);
    }
});

module.exports = passport;