const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'canteen_management',
    port: Number(process.env.DB_PORT) || 3306
});

connection.connect((err) => {
    if (err) {
        console.error('MySQL connection failed:', err.message);
        return;
    }
    console.log('Connected to MySQL Database');
});

module.exports = connection;