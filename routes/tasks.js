const express = require('express');
const Task = require('../models/Task');
const handleError = require('../utils/handleError');

const router = express.Router();
const updateOptions = { returnDocument: 'after', runValidators: true };

// GET /api/tasks — ყველა დავალება (?project=<id>&completed=true ფილტრებით)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.project) filter.project = req.query.project;
    if (req.query.completed !== undefined) filter.completed = req.query.completed === 'true';
    const tasks = await Task.find(filter)
      .populate('project', 'title status')
      .populate('assignee', 'firstName lastName')
      .sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /api/tasks/:id — ერთი დავალება
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('project', 'title status')
      .populate('assignee', 'firstName lastName');
    if (!task) return res.status(404).json({ message: 'დავალება ვერ მოიძებნა' });
    res.json(task);
  } catch (err) {
    handleError(res, err);
  }
});

// POST /api/tasks — დამატება
router.post('/', async (req, res) => {
  try {
    const { title, completed, priority, dueDate, project, assignee } = req.body;
    const task = await Task.create({ title, completed, priority, dueDate, project, assignee });
    res.status(201).json({ message: 'დავალება დაემატა', task });
  } catch (err) {
    handleError(res, err);
  }
});

// PUT /api/tasks/:id — სრული ჩანაცვლება
router.put('/:id', async (req, res) => {
  try {
    const { title, completed, priority, dueDate, project, assignee } = req.body;
    const task = await Task.findOneAndReplace(
      { _id: req.params.id },
      { title, completed, priority, dueDate, project, assignee },
      updateOptions
    );
    if (!task) return res.status(404).json({ message: 'დავალება ვერ მოიძებნა' });
    res.json({ message: 'დავალება განახლდა', task });
  } catch (err) {
    handleError(res, err);
  }
});

// PATCH /api/tasks/:id — ნაწილობრივი განახლება
router.patch('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, updateOptions);
    if (!task) return res.status(404).json({ message: 'დავალება ვერ მოიძებნა' });
    res.json({ message: 'დავალება განახლდა', task });
  } catch (err) {
    handleError(res, err);
  }
});

// DELETE /api/tasks/:id — წაშლა
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'დავალება ვერ მოიძებნა' });
    res.json({ message: 'დავალება წაიშალა', task });
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
