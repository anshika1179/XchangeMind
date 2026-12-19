const mongoose = require('mongoose');

const rewardSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    reviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Review', required: true },
    discountPercentage: { type: Number, required: true, min: 2, max: 5 },
    rewardCode: { type: String, required: true, unique: true },
    expiryDate: { type: Date, required: true },
    isRedeemed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Reward', rewardSchema);
