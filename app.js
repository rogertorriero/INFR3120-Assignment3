require('dotenv').config();

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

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

var app = express();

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

// Application routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/assignments', assignmentRouter);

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