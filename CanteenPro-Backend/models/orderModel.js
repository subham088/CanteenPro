const db = require('../db/connection');

const Order = {
    create: (data, callback) => {
        db.query('INSERT INTO orders SET ?', data, callback);
    },
    createDetails: (orderDetails, callback) => {
        db.query('INSERT INTO order_details (order_id, food_id, quantity, price) VALUES ?', [orderDetails], callback);
    },
    getByUserId: (userId, callback) => {
        db.query('SELECT * FROM orders WHERE user_id = ? ORDER BY order_date DESC', [userId], callback);
    },
    getAll: (callback) => {
        db.query('SELECT orders.*, users.name as user_name FROM orders JOIN users ON orders.user_id = users.id ORDER BY order_date DESC', callback);
    },
    updateStatus: (id, status, callback) => {
        db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id], callback);
    },
    getOrderDetails: (orderId, callback) => {
        db.query('SELECT order_details.*, food_items.food_name FROM order_details JOIN food_items ON order_details.food_id = food_items.id WHERE order_id = ?', [orderId], callback);
    },
    getSalesData: (callback) => {
        db.query('SELECT DATE(order_date) as date, SUM(total_amount) as total_revenue, COUNT(id) as total_orders FROM orders WHERE status = "Delivered" GROUP BY DATE(order_date) ORDER BY DATE(order_date) DESC', callback);
    },
    getTotalStats: (callback) => {
        const query = `
            SELECT 
                (SELECT COUNT(*) FROM users WHERE role = 'student') as students,
                (SELECT COUNT(*) FROM food_items) as foodItems,
                (SELECT COUNT(*) FROM orders) as orders,
                (SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE status = 'Delivered') as revenue
        `;
        db.query(query, callback);
    }
};

module.exports = Order;
