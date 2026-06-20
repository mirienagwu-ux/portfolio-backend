// controllers/service.controller.js

const Service = require('../models/service.model');

// CREATE
exports.create = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Service added successfully.',
      data: service
    });
  } catch (error) {
    next(error);
  }
};

// READ ALL
exports.getAll = async (req, res, next) => {
  try {
    const services = await Service.find();
    res.json({
      success: true,
      message: 'Services list retrieved successfully.',
      data: services
    });
  } catch (error) {
    next(error);
  }
};

// READ ONE
exports.getById = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({
      success: true,
      message: 'Service retrieved successfully.',
      data: service
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE
exports.update = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({
      success: true,
      message: 'Service updated successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// DELETE
exports.remove = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({
      success: true,
      message: 'Service deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};
