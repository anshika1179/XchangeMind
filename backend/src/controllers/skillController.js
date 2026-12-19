const Skill = require('../models/Skill');
const asyncHandler = require('../utils/asyncHandler');
const { findMatchingTeachers } = require('../services/matchingService');

const createSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.create({
    ...req.body,
    teacherId: req.user._id,
  });
  res.status(201).json(skill);
});

const getSkills = asyncHandler(async (req, res) => {
  const filter = { isActive: true };
  if (req.query.category) {
    filter.category = req.query.category;
  }
  const skills = await Skill.find(filter).populate('teacherId', 'name college averageRating profileImage');
  res.json(skills);
});

const getMatches = asyncHandler(async (req, res) => {
  const matches = await findMatchingTeachers(req.user.learnSkills, req.user._id);
  res.json(matches);
});

module.exports = { createSkill, getSkills, getMatches };
