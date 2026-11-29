const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/user');

/* Google Authentication */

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

/* GitHub Authentication */

// Configure GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL,
    state: true
},
async function(accessToken, refreshToken, profile, done) {
    try {
        // Find or create the GitHub user
        let user = await User.findOneAndUpdate(
            {
                provider: 'github',
                providerId: profile.id
            },
            {
                $set: {
                    displayName: profile.displayName || profile.username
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

/* User Sessions */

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