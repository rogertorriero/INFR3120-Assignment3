let express = require('express');
let router = express.Router();
let passport = require('passport');

/* The Login Page */

// Display the login page
router.get('/login', function(req, res) {

    if (req.isAuthenticated()) {
        return res.redirect('/assignments');
    }

    let message = "";

    if (req.query.error == "1") {
        message = "Authentication failed. Please try again.";
    }

    res.render('Auth/login', {
        title: 'Login',
        message: message
    });
});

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

/* GitHub Authentication */

// Redirect the user to GitHub
router.get('/github',
    passport.authenticate('github')
);

// Handle GitHub's authentication response
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/auth/login?error=1'
    }),
    function(req, res) {
        res.redirect('/assignments');
    }
);

/* Logout Operation */

// End the authenticated user's session
router.post('/logout', function(req, res, next) {

    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        req.session.destroy(function(err) {
            if (err) {
                return next(err);
            }

            res.clearCookie('connect.sid', {path: '/'});
            res.redirect('/assignments');
        });
    });
});

module.exports = router;