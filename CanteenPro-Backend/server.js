require('dotenv').config();

const express = require('express');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Session config
app.set('trust proxy', 1); // trust first proxy for secure cookies

// Force HTTPS proxy recognition to guarantee secure session cookies are set even behind complex proxy networks
app.use((req, res, next) => {
    req.headers['x-forwarded-proto'] = 'https';
    next();
});

app.use(session({
    secret: 'canteen_secret_key',
    resave: true,              // Changed to true to keep session alive
    saveUninitialized: true,   // Changed to true
    cookie: { 
        secure: true,          // Required for SameSite=none cookies
        sameSite: 'none',      // Crucial for cross-origin iframes like the AI Studio preview
        maxAge: 1000 * 60 * 60 * 24 // 1 day expiration
    }
}));


// Provide session user variable to all views
app.use((req, res, next) => {
    res.locals.user = req.session.userName || null;
    res.locals.role = req.session.role || null;
    next();
});

// Routes
app.use('/', authRoutes);
app.use('/student', studentRoutes);
app.use('/admin', adminRoutes);

// Catch-all route for missing pages
app.use((req, res) => {
    res.status(404).render('login', { error: 'Page not found' });
});

// Since the user environment expects port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
