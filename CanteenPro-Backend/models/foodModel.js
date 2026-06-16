const db = require('../db/connection');

const Food = {
    getAll: (callback) => {
        db.query('SELECT * FROM food_items', callback);
    },
    getByCategory: (category, callback) => {
        db.query('SELECT * FROM food_items WHERE category = ?', [category], callback);
    },
    searchByName: (name, callback) => {
        db.query('SELECT * FROM food_items WHERE food_name LIKE ?', [`%${name}%`], callback);
    },
    findById: (id, callback) => {
        db.query('SELECT * FROM food_items WHERE id = ?', [id], callback);
    },
    add: (data, callback) => {
        db.query('INSERT INTO food_items SET ?', data, callback);
    },
    update: (id, data, callback) => {
        db.query('UPDATE food_items SET ? WHERE id = ?', [data, id], callback);
    },
    delete: (id, callback) => {
        db.query('DELETE FROM food_items WHERE id = ?', [id], callback);
    }
};

module.exports = Food;
