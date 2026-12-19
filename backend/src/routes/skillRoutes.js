const express = require('express');
const { createSkill, getSkills, getMatches } = require('../controllers/skillController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createSkill);
router.get('/', getSkills);
router.get('/matches', protect, getMatches);

module.exports = router;
