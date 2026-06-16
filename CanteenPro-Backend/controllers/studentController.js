const Food = require('../models/foodModel');
const Order = require('../models/orderModel');
const User = require('../models/userModel');

exports.getDashboard = (req, res) => {
    Order.getByUserId(req.session.userId, (err, orders) => {
        if (err) orders = [];
        res.render('student/dashboard', { user: req.session.userName, recentOrders: orders.slice(0, 5) });
    });
};

exports.getMenu = (req, res) => {
    const { search, category } = req.query;

    if (search) {
        Food.searchByName(search, (err, results) => {
            res.render('student/menu', { foodItems: results || [], user: req.session.userName, currentSearch: search, currentCategory: '' });
        });
    } else if (category && category !== 'All') {
        Food.getByCategory(category, (err, results) => {
            res.render('student/menu', { foodItems: results || [], user: req.session.userName, currentCategory: category, currentSearch: '' });
        });
    } else {
        Food.getAll((err, results) => {
            res.render('student/menu', { foodItems: results || [], user: req.session.userName, currentCategory: 'All', currentSearch: '' });
        });
    }
};

exports.postOrder = (req, res) => {
    const { foodId, quantity, price } = req.body;
    const total = parseFloat(price) * parseInt(quantity);
    
    const orderData = { 
        user_id: req.session.userId, 
        total_amount: total, 
        status: 'Pending' 
    };

    Order.create(orderData, (err, result) => {
        if (err) {
            console.error(err);
            return res.redirect('/student/menu');
        }
        
        const orderId = result.insertId;
        const detailsData = [[orderId, foodId, quantity, price]];
        
        Order.createDetails(detailsData, (err) => {
            if (err) console.error(err);
            res.redirect('/student/orders');
        });
    });
};

exports.getOrderHistory = (req, res) => {
    Order.getByUserId(req.session.userId, (err, results) => {
        res.render('student/orderHistory', { orders: results || [], user: req.session.userName });
    });
};

exports.getProfile = (req, res) => {
    User.findById(req.session.userId, (err, results) => {
        let student = {};
        if (results && results.length > 0) student = results[0];
        res.render('student/profile', { user: req.session.userName, student });
    });
};
