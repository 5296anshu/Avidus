const express = require('express');
const ActivityLog = require('../models/ActivityLog');
const { authMiddleware, adminOnly } = require('../middleware/auth');

const router = express.Router();
router.use(authMiddleware);

router.get('/', adminOnly, async (req, res) => {
  try {
    const logs = await ActivityLog.find().populate('user', 'name email role').sort({ createdAt: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch logs' });
  }
});

module.exports = router;
