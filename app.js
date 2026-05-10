const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const passport = require('passport');
const app = express();

// Passport config
require('./config/passport')(passport);

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mobile-repair-shop')
    .then(() => {
        console.log('MongoDB Connected Successfully to localhost');
    })
    .catch(err => {
        console.error('MongoDB Connection Error:', err.message);
        console.error('Make sure MongoDB is running on localhost:27017');
        // Do NOT exit — let the server still start so non-DB pages render
    });

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Express Session
app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Connect flash
app.use(flash());

// Global variables
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.user = req.user || null;
    next();
});

// Debug middleware - Log all requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/booking', require('./routes/booking'));
app.use('/contact', require('./routes/contact'));

// Home route
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Mobile Repair Shop - Expert Device Repairs'
    });
});

app.get('/services', (req, res) => {
    res.render('services', {
        title: 'Our Services - Mobile Repair Shop'
    });
});

app.get('/about', (req, res) => {
    res.render('about', {
        title: 'About Us - Mobile Repair Shop'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', {
        title: 'Contact Us - Mobile Repair Shop'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Server Error:', err);

    if (res.headersSent) {
        return next(err);
    }

    console.error(err.stack);

    if (err.name === 'ValidationError') {
        return res.status(400).render('error', {
            title: 'Validation Error',
            message: 'Please check your input.',
            error: err.message
        });
    }

    if (err.code === 11000) {
        return res.status(400).render('error', {
            title: 'Duplicate Error',
            message: 'This email is already registered.',
            error: err.message
        });
    }

    res.status(500).render('error', {
        title: 'Server Error',
        message: 'Something went wrong! Please try again.',
        error: process.env.NODE_ENV !== 'production' ? err.message : null
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).render('error', {
        title: '404 Not Found',
        message: 'The page you are looking for does not exist.',
        error: null
    });
});

// Start the server
app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});