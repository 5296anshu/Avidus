const express = require('express');
const User = require('../models/User');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logActivity } = require('../middleware/logger');

const router = express.Router();

router.use(authMiddleware);

router.get('/me', async (req, res) => {
  const user = req.user;
  res.json({ id: user._id, name: user.name, email: user.email, role: user.role, status: user.status });
});

router.get('/', adminOnly, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

router.patch('/:id/status', adminOnly, async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  if (!['Active', 'Inactive'].includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  try {
    const user = await User.findByIdAndUpdate(id, { status }, { new: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    await logActivity({ userId: req.user._id, action: 'update-status', entity: 'User', entityId: user._id, details: `Set status to ${status}` });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update status' });
  }
});

router.delete('/:id', adminOnly, async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    await logActivity({ userId: req.user._id, action: 'delete-user', entity: 'User', entityId: user._id, details: `Deleted user ${user.email}` });

    res.json({ message: 'User removed successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete user' });
  }
});

module.exports = router;
