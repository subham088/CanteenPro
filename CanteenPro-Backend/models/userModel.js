const db = require('../db/connection');

const User = {
    // Find user by email (for login)
    findByEmail: (email, callback) => {
        db.query('SELECT * FROM users WHERE email = ?', [email], callback);
    },
    // Create new student
    create: (data, callback) => {
        db.query('INSERT INTO users SET ?', data, callback);
    },
    // Find user by id
    findById: (id, callback) => {
        db.query('SELECT * FROM users WHERE id = ?', [id], callback);
    }
};

module.exports = User;
