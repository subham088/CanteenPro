const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const authMiddleware = require('../middleware/authMiddleware');
const { isStudent } = require('../middleware/roleMiddleware');

router.use(authMiddleware, isStudent);

router.get('/', studentController.getDashboard);
router.get('/menu', studentController.getMenu);
router.post('/order', studentController.postOrder);
router.get('/orders', studentController.getOrderHistory);
router.get('/profile', studentController.getProfile);

module.exports = router;
