require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

// Database setup
var mongoose = require('mongoose');
var db = require('./config/db');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var assignmentRouter = require('./routes/assignment');

var app = express();

// Connect to MongoDB
// MongoDB connetion needs to be disabled temporaly for local testing
/*
mongoose.connect(db.URI).catch(function(err) {
  console.error('Connection Error:', err.message);

  // Display individual database server errors
  if (err.reason && err.reason.servers) {
    err.reason.servers.forEach(function(server, address) {
      console.log(address);
      console.log(server.error);
    });
  }
});

var mongoDB = mongoose.connection;

mongoDB.once('open', function() {
  console.log('Connected to MongoDB');
});
*/
// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Bootstrap and Font Awesome
app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap')));
app.use('/@fortawesome/fontawesome-free', express.static(path.join(__dirname, 'node_modules/@fortawesome/fontawesome-free')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/assignments', assignmentRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;