const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Reward = require('../models/Reward');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { generateRewardCode, getRewardDiscountPercentage } = require('../services/rewardService');

const createReview = asyncHandler(async (req, res) => {
  const { bookingId, rating, comment } = req.body;
  const booking = await Booking.findOne({
    _id: bookingId,
    learnerId: req.user._id,
    attendanceStatus: 'attended',
  });

  if (!booking) {
    res.status(400);
    throw new Error('Eligible attendance-verified booking not found');
  }

  const review = await Review.create({
    bookingId: booking._id,
    learnerId: req.user._id,
    teacherId: booking.teacherId,
    rating,
    comment: comment || '',
    isVerified: true,
  });

  const teacherReviews = await Review.find({ teacherId: booking.teacherId, isVerified: true });
  const totalRating = teacherReviews.reduce((sum, item) => sum + item.rating, 0);
  const averageRating = Number((totalRating / teacherReviews.length).toFixed(1));
  await User.findByIdAndUpdate(booking.teacherId, { averageRating });

  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + 30);

  const reward = await Reward.create({
    userId: req.user._id,
    reviewId: review._id,
    discountPercentage: getRewardDiscountPercentage(),
    rewardCode: generateRewardCode(),
    expiryDate,
  });

  res.status(201).json({ review, reward });
});

module.exports = { createReview };
