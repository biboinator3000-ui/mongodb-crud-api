const express = require('express');
const Project = require('../models/Project');
const handleError = require('../utils/handleError');

const router = express.Router();
const updateOptions = { returnDocument: 'after', runValidators: true };

// GET /api/projects — ყველა პროექტი (?status=active ფილტრით)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    const projects = await Project.find(filter)
      .populate('owner', 'firstName lastName email')
      .sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /api/projects/:id — ერთი პროექტი
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('owner', 'firstName lastName email');
    if (!project) return res.status(404).json({ message: 'პროექტი ვერ მოიძებნა' });
    res.json(project);
  } catch (err) {
    handleError(res, err);
  }
});

// POST /api/projects — დამატება
router.post('/', async (req, res) => {
  try {
    const { title, description, status, owner, technologies } = req.body;
    const project = await Project.create({ title, description, status, owner, technologies });
    res.status(201).json({ message: 'პროექტი დაემატა', project });
  } catch (err) {
    handleError(res, err);
  }
});

// PUT /api/projects/:id — სრული ჩანაცვლება
router.put('/:id', async (req, res) => {
  try {
    const { title, description, status, owner, technologies } = req.body;
    const project = await Project.findOneAndReplace(
      { _id: req.params.id },
      { title, description, status, owner, technologies },
      updateOptions
    );
    if (!project) return res.status(404).json({ message: 'პროექტი ვერ მოიძებნა' });
    res.json({ message: 'პროექტი განახლდა', project });
  } catch (err) {
    handleError(res, err);
  }
});

// PATCH /api/projects/:id — ნაწილობრივი განახლება
router.patch('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, updateOptions);
    if (!project) return res.status(404).json({ message: 'პროექტი ვერ მოიძებნა' });
    res.json({ message: 'პროექტი განახლდა', project });
  } catch (err) {
    handleError(res, err);
  }
});

// DELETE /api/projects/:id — წაშლა
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ message: 'პროექტი ვერ მოიძებნა' });
    res.json({ message: 'პროექტი წაიშალა', project });
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
