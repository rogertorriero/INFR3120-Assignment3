require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Authentication dependencies
var passport = require('./config/passport');
var session = require('express-session');
var mongoStoreModule = require('connect-mongo');
var MongoStore = mongoStoreModule.MongoStore || mongoStoreModule.default || mongoStoreModule;

// Import CSRF protection
var csrfProtection = require('./middleware/csrf');

// MongoDB configuration
var mongoose = require('mongoose');
var db = require('./config/db');

// Connect to MongoDB
mongoose.connect(db.URI).catch(function(err) {
    console.error('Connection Error:', err.message);
});

var mongoDB = mongoose.connection;

mongoDB.once('open', function() {
    console.log('Connected to MongoDB');
});

// Import routes
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var assignmentRouter = require('./routes/assignment');
var authRouter = require('./routes/auth');

var app = express();

// Trust Render's reverse proxy
app.set('trust proxy', 1);

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Bootstrap and Font Awesome
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap')));
app.use('/@fortawesome/fontawesome-free', express.static(path.join(__dirname, 'node_modules/@fortawesome/fontawesome-free')));

// Verify session secret is configured
if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET is not configured');
}

// Configure authentication sessions
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
        mongoUrl: db.URI,
        collectionName: 'sessions'
    }),

    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Initialize Passport authentication
app.use(passport.initialize());
app.use(passport.session());

// Make authenticated user available to EJS pages
app.use(function(req, res, next) {
    res.locals.user = req.user || null;
    next();
});

// Enable CSRF protection
app.use(csrfProtection);

// Application routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/assignments', assignmentRouter);
app.use('/auth', authRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;