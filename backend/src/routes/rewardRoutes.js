const express = require('express');
const { getRewards, redeemReward } = require('../controllers/rewardController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', protect, getRewards);
router.post('/redeem', protect, redeemReward);

module.exports = router;
