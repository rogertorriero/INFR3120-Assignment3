// Check if the user is authenticated
function requireAuth(req, res, next) {

    if (req.isAuthenticated()) {
        return next();
    }

    // Redirect unauthenticated users to the login page
    res.redirect('/auth/login');
}

module.exports = requireAuth;