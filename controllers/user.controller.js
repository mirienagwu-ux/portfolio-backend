// controllers/user.controller.js

const User = require('../models/user.model');

// CREATE
exports.create = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({
      success: true,
      message: 'User added successfully.',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// READ ALL
exports.getAll = async (req, res, next) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      message: 'Users list retrieved successfully.',
      data: users
    });
  } catch (error) {
    next(error);
  }
};

// READ ONE
exports.getById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({
      success: true,
      message: 'User retrieved successfully.',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE  (also refreshes the `updated` timestamp)
exports.update = async (req, res, next) => {
  try {
    const payload = { ...req.body, updated: Date.now() };
    const user = await User.findByIdAndUpdate(req.params.id, payload, { new: true });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({
      success: true,
      message: 'User updated successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// DELETE
exports.remove = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({
      success: true,
      message: 'User deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};
