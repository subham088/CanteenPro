const Food = require('../models/foodModel');
const Order = require('../models/orderModel');

exports.getDashboard = (req, res) => {
    Order.getTotalStats((err, results) => {
        let stats = { students: 0, foodItems: 0, orders: 0, revenue: 0 };
        if (results && results.length > 0) {
            stats = results[0];
        }
        Order.getAll((err, orders) => {
            res.render('admin/dashboard', { stats, recentOrders: (orders || []).slice(0, 5), user: req.session.userName });
        });
    });
};

exports.getManageMenu = (req, res) => {
    Food.getAll((err, results) => {
        res.render('admin/manageMenu', { foodItems: results || [], user: req.session.userName });
    });
};

exports.getAddFood = (req, res) => {
    res.render('admin/addFood', { user: req.session.userName });
};

exports.postAddFood = (req, res) => {
    const { food_name, category, price, description, image } = req.body;
    Food.add({ food_name, category, price, description, image }, (err) => {
        if (err) console.error(err);
        res.redirect('/admin/menu');
    });
};

exports.getEditFood = (req, res) => {
    const id = req.params.id;
    Food.findById(id, (err, results) => {
        if (err || !results || results.length === 0) return res.redirect('/admin/menu');
        res.render('admin/editFood', { food: results[0], user: req.session.userName });
    });
};

exports.postEditFood = (req, res) => {
    const id = req.params.id;
    const { food_name, category, price, description, image } = req.body;
    Food.update(id, { food_name, category, price, description, image }, (err) => {
        if (err) console.error(err);
        res.redirect('/admin/menu');
    });
};

exports.postDeleteFood = (req, res) => {
    const id = req.body.id;
    Food.delete(id, (err) => {
        if (err) console.error(err);
        res.redirect('/admin/menu');
    });
};

exports.getManageOrders = (req, res) => {
    Order.getAll((err, results) => {
        res.render('admin/manageOrders', { orders: results || [], user: req.session.userName });
    });
};

exports.postUpdateOrderStatus = (req, res) => {
    const { orderId, status } = req.body;
    Order.updateStatus(orderId, status, (err) => {
        if (err) console.error(err);
        res.redirect('/admin/orders');
    });
};

exports.getSalesReport = (req, res) => {
    Order.getSalesData((err, results) => {
        res.render('admin/salesReport', { sales: results || [], user: req.session.userName });
    });
};
