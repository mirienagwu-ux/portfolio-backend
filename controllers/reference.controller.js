// controllers/reference.controller.js

const Reference = require('../models/reference.model');

// CREATE
exports.create = async (req, res, next) => {
  try {
    const reference = await Reference.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Reference added successfully.',
      data: reference
    });
  } catch (error) {
    next(error);
  }
};

// READ ALL
exports.getAll = async (req, res, next) => {
  try {
    const references = await Reference.find();
    res.json({
      success: true,
      message: 'References list retrieved successfully.',
      data: references
    });
  } catch (error) {
    next(error);
  }
};

// READ ONE
exports.getById = async (req, res, next) => {
  try {
    const reference = await Reference.findById(req.params.id);
    if (!reference) {
      return res.status(404).json({ success: false, message: 'Reference not found.' });
    }
    res.json({
      success: true,
      message: 'Reference retrieved successfully.',
      data: reference
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE
exports.update = async (req, res, next) => {
  try {
    const reference = await Reference.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!reference) {
      return res.status(404).json({ success: false, message: 'Reference not found.' });
    }
    res.json({
      success: true,
      message: 'Reference updated successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// DELETE
exports.remove = async (req, res, next) => {
  try {
    const reference = await Reference.findByIdAndDelete(req.params.id);
    if (!reference) {
      return res.status(404).json({ success: false, message: 'Reference not found.' });
    }
    res.json({
      success: true,
      message: 'Reference deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};
