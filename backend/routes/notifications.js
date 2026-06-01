const express = require('express');
const router = express.Router();
const { getNotifications, createNotification, markAsRead, markAllAsRead } = require('../controllers/notificationController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getNotifications);
router.post('/', protect, authorize('admin'), createNotification);
router.put('/:id/read', protect, markAsRead);
router.put('/read-all', protect, markAllAsRead);

module.exports = router;
