const crypto = require('crypto');

const generateRewardCode = () =>
  `XM-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

const getRewardDiscountPercentage = () => Math.floor(Math.random() * 4) + 2; // 2% to 5%

module.exports = { generateRewardCode, getRewardDiscountPercentage };
