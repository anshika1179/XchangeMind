const Booking = require('../models/Booking');
const asyncHandler = require('../utils/asyncHandler');

const createBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.create({
    ...req.body,
    learnerId: req.user._id,
  });
  res.status(201).json(booking);
});

const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({
    $or: [{ learnerId: req.user._id }, { teacherId: req.user._id }],
  })
    .populate('skillId', 'skillName sessionPrice sessionDuration')
    .sort({ createdAt: -1 });
  res.json(bookings);
});

const confirmBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findOne({ _id: req.params.id, teacherId: req.user._id });
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }
  booking.bookingStatus = 'confirmed';
  await booking.save();
  res.json(booking);
});

const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findOne({
    _id: req.params.id,
    $or: [{ learnerId: req.user._id }, { teacherId: req.user._id }],
  });
  if (!booking) {
    res.status(404);
    throw new Error('Booking not found');
  }
  booking.bookingStatus = 'cancelled';
  booking.cancellationStatus = 'cancelled';
  await booking.save();
  res.json(booking);
});

module.exports = { createBooking, getBookings, confirmBooking, cancelBooking };
