module.exports = (req, res, next) => {
    console.log(`[MIDDLEWARE] Checking path: ${req.originalUrl}`);
    if (!req.session.userId) {
        console.log(`[MIDDLEWARE] ⛔ Access Denied! No active session cookie found. Redirecting to login.`);
        // Pass an explicit error query parameter if cookies are dropped
        return res.redirect('/login?error=SessionExpired');
    }
    console.log(`[MIDDLEWARE] ✅ Access Granted for UserID: ${req.session.userId}`);
    next();
};
