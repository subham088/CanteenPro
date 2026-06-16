exports.isAdmin = (req, res, next) => {
    if (req.session.role !== 'admin') {
        return res.redirect('/student');
    }
    next();
};

exports.isStudent = (req, res, next) => {
    if (req.session.role !== 'student') {
        return res.redirect('/admin');
    }
    next();
};
