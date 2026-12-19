const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    learnerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    sessionDate: { type: Date, required: true },
    startTime: { type: String, required: true },
    duration: { type: Number, required: true, min: 15 },
    bookingStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending',
    },
    attendanceStatus: {
      type: String,
      enum: ['pending', 'attended', 'absent'],
      default: 'pending',
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'paid', 'refunded'],
      default: 'unpaid',
    },
    cancellationStatus: {
      type: String,
      enum: ['none', 'requested', 'cancelled'],
      default: 'none',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
