const User = require('../models/userModel');

exports.getLogin = (req, res) => {
    console.log(`\n--- GET /LOGIN START ---`);
    console.log(`[CHECK] Current Session UserID: ${req.session.userId}`);
    
    // If already logged in, redirect
    if (req.session.userId) {
        console.log(`[REDIRECT] User already logged in. Routing to dashboard...`);
        if (req.session.role === 'admin') return res.redirect('/admin');
        else return res.redirect('/student');
    }
    
    let errorMsg = null;
    if (req.query.error === 'SessionExpired') {
        errorMsg = 'Session expired or your browser is blocking cookies (required for login).';
        console.log(`[WARNING] Client received SessionExpired error on previous redirect.`);
    }
    
    console.log(`[RENDER] Returning login.ejs page to client.`);
    res.render('login', { error: errorMsg });
};

exports.postLogin = (req, res) => {
    const { email, password } = req.body;
    console.log(`\n--- POST /LOGIN START ---`);
    console.log(`[STEP 1] Form submitted with Email: "${email}"`);
    
    User.findByEmail(email, (err, results) => {
        if (err) {
            console.error('[ERROR] Database error during login:', err);
            return res.render('login', { error: 'Database error' });
        }
        
        console.log(`[STEP 2] Database Query successful. Found user count: ${results ? results.length : 0}`);
        
        if (results && results.length > 0) {
            const user = results[0];
            console.log(`[STEP 3] Verifying password. Provided: "${password}", Expected: "${user.password}"`);
            
            // Simple string comparison for password as per prompt constraints for beginner level.
            if (password === user.password || password.toLowerCase() === user.password.toLowerCase()) {
                console.log(`[STEP 4] Password matched! Initializing session for User: ${user.name}`);
                
                req.session.userId = user.id;
                req.session.role = user.role;
                req.session.userName = user.name;
                
                // CRITICAL FIX: Ensure session is saved to memory/store BEFORE redirecting
                req.session.save((saveErr) => {
                    if (saveErr) {
                        console.error('[ERROR] Failed to save session:', saveErr);
                    }
                    console.log(`[STEP 5] Session fully saved. Executing Redirect to: ${user.role === 'admin' ? '/admin' : '/student'}`);
                    
                    if (user.role === 'admin') return res.redirect('/admin');
                    return res.redirect('/student');
                });
                return; // Stop execution here
            } else {
                console.log(`[FAILED] Incorrect password.`);
            }
        } else {
            console.log(`[FAILED] No account associated with this email.`);
        }
        
        console.log(`[STEP 6] Login rejected. Reloading login page with error message.`);
        res.render('login', { error: 'Invalid email or password' });
    });
};

exports.getRegister = (req, res) => {
    if (req.session.userId) {
        if (req.session.role === 'admin') return res.redirect('/admin');
        else return res.redirect('/student');
    }
    res.render('register', { error: null });
};

exports.postRegister = (req, res) => {
    const { name, email, password } = req.body;
    // Basic validation
    if (!name || !email || !password) {
        return res.render('register', { error: 'All fields are required' });
    }

    if (!email.toLowerCase().endsWith('@nist.edu')) {
        return res.render('register', { error: 'Only @nist.edu email addresses are allowed.' });
    }

    const expectedPassword = email.substring(0, 5).toLowerCase();
    if (password.toLowerCase() !== expectedPassword) {
        return res.render('register', { error: `Password must be the first 5 characters of your email ("${expectedPassword}")` });
    }

    User.findByEmail(email, (err, results) => {
        if (err) return res.render('register', { error: 'Database error' });
        if (results && results.length > 0) {
            return res.render('register', { error: 'Email already exists' });
        }

        const userData = { name, email, password, role: 'student' };
        User.create(userData, (err) => {
            if (err) {
                console.error(err);
                return res.render('register', { error: 'Error creating account' });
            }
            res.redirect('/login');
        });
    });
};

exports.logout = (req, res) => {
    req.session.destroy(err => {
        if (err) console.error(err);
        res.redirect('/login');
    });
};
