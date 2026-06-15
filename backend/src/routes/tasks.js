const express = require('express');
const Task = require('../models/Task');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const { logActivity } = require('../middleware/logger');

const router = express.Router();
router.use(authMiddleware);

router.post('/', async (req, res) => {
  const { title, description } = req.body;
  try {
    const task = await Task.create({ title, description, owner: req.user._id });
    await logActivity({ userId: req.user._id, action: 'create-task', entity: 'Task', entityId: task._id, details: `Created task ${title}` });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task' });
  }
});

router.get('/', async (req, res) => {
  try {
    const query = req.user.role === 'Admin' ? {} : { owner: req.user._id };
    const tasks = await Task.find(query).populate('owner', 'name email role');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('owner', 'name email role');
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.user.role !== 'Admin' && !task.owner._id.equals(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch task' });
  }
});

router.patch('/:id', async (req, res) => {
  const updates = req.body;
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.user.role !== 'Admin' && !task.owner.equals(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    Object.assign(task, updates);
    await task.save();
    await logActivity({ userId: req.user._id, action: 'update-task', entity: 'Task', entityId: task._id, details: `Updated task ${task.title}` });
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update task' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (req.user.role !== 'Admin' && !task.owner.equals(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await task.remove();
    await logActivity({ userId: req.user._id, action: 'delete-task', entity: 'Task', entityId: task._id, details: `Deleted task ${task.title}` });
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete task' });
  }
});

module.exports = router;
