const express = require('express');
const User = require('../models/User');
const handleError = require('../utils/handleError');

const router = express.Router();
const updateOptions = { returnDocument: 'after', runValidators: true };

// GET /api/users — ყველა მომხმარებელი
router.get('/', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    handleError(res, err);
  }
});

// GET /api/users/:id — ერთი მომხმარებელი
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'მომხმარებელი ვერ მოიძებნა' });
    res.json(user);
  } catch (err) {
    handleError(res, err);
  }
});

// POST /api/users — დამატება
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, age, position, email } = req.body;
    const user = await User.create({ firstName, lastName, age, position, email });
    res.status(201).json({ message: 'მომხმარებელი დაემატა', user });
  } catch (err) {
    handleError(res, err);
  }
});

// PUT /api/users/:id — სრული ჩანაცვლება
router.put('/:id', async (req, res) => {
  try {
    const { firstName, lastName, age, position, email } = req.body;
    const user = await User.findOneAndReplace(
      { _id: req.params.id },
      { firstName, lastName, age, position, email },
      updateOptions
    );
    if (!user) return res.status(404).json({ message: 'მომხმარებელი ვერ მოიძებნა' });
    res.json({ message: 'მომხმარებელი განახლდა', user });
  } catch (err) {
    handleError(res, err);
  }
});

// PATCH /api/users/:id — ნაწილობრივი განახლება
router.patch('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, updateOptions);
    if (!user) return res.status(404).json({ message: 'მომხმარებელი ვერ მოიძებნა' });
    res.json({ message: 'მომხმარებელი განახლდა', user });
  } catch (err) {
    handleError(res, err);
  }
});

// DELETE /api/users/:id — წაშლა
router.delete('/:id', async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'მომხმარებელი ვერ მოიძებნა' });
    res.json({ message: 'მომხმარებელი წაიშალა', user });
  } catch (err) {
    handleError(res, err);
  }
});

module.exports = router;
