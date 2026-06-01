const express = require('express');
const router = express.Router();
const { getAllTrainers, getTrainer, getTrainerByUserId, updateTrainer, deleteTrainer, assignMember } = require('../controllers/trainerController');
const { protect, authorize } = require('../middleware/auth');

router.get('/', protect, getAllTrainers);
router.get('/user/:userId', protect, getTrainerByUserId);
router.get('/:id', protect, getTrainer);
router.put('/:id', protect, authorize('admin'), updateTrainer);
router.delete('/:id', protect, authorize('admin'), deleteTrainer);
router.post('/:id/assign/:memberId', protect, authorize('admin'), assignMember);

module.exports = router;
