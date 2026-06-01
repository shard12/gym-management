const express = require('express');
const router = express.Router();
const { createPayment, getAllPayments, getMemberPayments, getRevenue } = require('../controllers/paymentController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', protect, authorize('admin'), createPayment);
router.get('/', protect, authorize('admin'), getAllPayments);
router.get('/revenue', protect, authorize('admin'), getRevenue);
router.get('/member/:memberId', protect, getMemberPayments);

module.exports = router;
