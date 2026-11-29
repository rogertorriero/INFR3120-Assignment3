let express = require('express');
let router = express.Router();
let passport = require('passport');

/* Google Authentication */

// Redirect the user to Google
router.get('/google', passport.authenticate('google', {
    scope: ['profile']
}));

// Handle Google's authentication response
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/auth/login?error=1'
    }),
    function(req, res) {
        res.redirect('/assignments');
    }
);

module.exports = router;