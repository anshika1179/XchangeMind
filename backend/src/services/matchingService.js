const User = require('../models/User');

const findMatchingTeachers = async (learnSkills = [], excludeUserId) => {
  if (!learnSkills.length) {
    return [];
  }
  return User.find({
    _id: { $ne: excludeUserId },
    teachSkills: { $in: learnSkills },
  }).select('-password -email');
};

module.exports = { findMatchingTeachers };
