const Reward = require('../models/Reward');
const asyncHandler = require('../utils/asyncHandler');

const getRewards = asyncHandler(async (req, res) => {
  const rewards = await Reward.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(rewards);
});

const redeemReward = asyncHandler(async (req, res) => {
  const { rewardCode } = req.body;
  const reward = await Reward.findOne({
    userId: req.user._id,
    rewardCode,
    isRedeemed: false,
    expiryDate: { $gt: new Date() },
  });

  if (!reward) {
    res.status(400);
    throw new Error('Invalid, expired, or already redeemed reward code');
  }

  reward.isRedeemed = true;
  await reward.save();
  res.json(reward);
});

module.exports = { getRewards, redeemReward };
