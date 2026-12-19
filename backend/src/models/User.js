const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    college: { type: String, trim: true, default: '' },
    about: { type: String, trim: true, default: '' },
    gender: {
      type: String,
      enum: ['male', 'female', 'non-binary', 'prefer-not-to-say', ''],
      default: '',
    },
    role: { type: String, enum: ['student', 'admin'], default: 'student' },
    teachSkills: [{ type: String, trim: true }],
    learnSkills: [{ type: String, trim: true }],
    profileImage: { type: String, default: '' },
    availability: [
      {
        day: { type: String, trim: true },
        slots: [{ type: String, trim: true }],
      },
    ],
    averageRating: { type: Number, default: 5, min: 0, max: 5 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
