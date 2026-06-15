const ActivityLog = require('../models/ActivityLog');

const logActivity = async ({ userId, action, entity, entityId, ip, details }) => {
  try {
    await ActivityLog.create({
      user: userId,
      action,
      entity,
      entityId,
      ip,
      details,
    });
  } catch (error) {
    console.error('Activity log error:', error);
  }
};

module.exports = { logActivity };
