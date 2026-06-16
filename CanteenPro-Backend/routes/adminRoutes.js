const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/roleMiddleware');

router.use(authMiddleware, isAdmin);

router.get('/', adminController.getDashboard);
router.get('/menu', adminController.getManageMenu);
router.get('/menu/add', adminController.getAddFood);
router.post('/menu/add', adminController.postAddFood);
router.get('/menu/edit/:id', adminController.getEditFood);
router.post('/menu/edit/:id', adminController.postEditFood);
router.post('/menu/delete', adminController.postDeleteFood);
router.get('/orders', adminController.getManageOrders);
router.post('/orders/update', adminController.postUpdateOrderStatus);
router.get('/sales', adminController.getSalesReport);

module.exports = router;
