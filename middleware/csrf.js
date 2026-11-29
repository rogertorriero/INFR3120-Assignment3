const crypto = require('crypto');

// Generate and validate CSRF tokens
function csrfProtection(req, res, next) {

    // Only authenticated users need modification tokens
    if (!req.isAuthenticated()) {
        res.locals.csrfToken = "";
        return next();
    }

    // Generate a token for the current session
    if (!req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    }

    // Validate POST requests
    if (req.method === 'POST') {
        if (!req.body || req.body._csrf !== req.session.csrfToken) {
            return res.status(403).send('Invalid security token');
        }
    }

    // Make the token available to EJS templates
    res.locals.csrfToken = req.session.csrfToken;

    next();
}

module.exports = csrfProtection;