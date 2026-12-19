const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const asyncHandler = require('../utils/asyncHandler');
const { calculateCommission } = require('../services/paymentService');

const createOrder = asyncHandler(async (req, res) => {
  const { bookingId, amount, isNewTeacherBoost } = req.body;
  const booking = await Booking.findById(bookingId);
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }

  const { platformCommission, teacherEarning } = calculateCommission(amount, Boolean(isNewTeacherBoost));
  const payment = await Payment.create({
    bookingId: booking._id,
    learnerId: req.user._id,
    teacherId: booking.teacherId,
    amount,
    platformCommission,
    teacherEarning,
    paymentStatus: 'created',
  });

  res.status(201).json(payment);
});

const verifyPayment = asyncHandler(async (req, res) => {
  const { paymentId, transactionId } = req.body;
  const payment = await Payment.findById(paymentId);
  if (!payment) {
    res.status(404);
    throw new Error('Payment record not found');
  }

  payment.transactionId = transactionId || payment.transactionId;
  payment.paymentStatus = 'paid';
  await payment.save();

  await Booking.findByIdAndUpdate(payment.bookingId, { paymentStatus: 'paid' });
  res.json(payment);
});

module.exports = { createOrder, verifyPayment };
