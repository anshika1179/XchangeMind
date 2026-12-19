const Notification = require('../models/Notification');

const createNotification = async ({ userId, title, message, notificationType = 'general' }) => {
  return Notification.create({ userId, title, message, notificationType });
};

module.exports = { createNotification };
