// controllers/project.controller.js

const Project = require('../models/project.model');

// CREATE
exports.create = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Project added successfully.',
      data: project
    });
  } catch (error) {
    next(error);
  }
};

// READ ALL
exports.getAll = async (req, res, next) => {
  try {
    const projects = await Project.find();
    res.json({
      success: true,
      message: 'Projects list retrieved successfully.',
      data: projects
    });
  } catch (error) {
    next(error);
  }
};

// READ ONE
exports.getById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.json({
      success: true,
      message: 'Project retrieved successfully.',
      data: project
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE
exports.update = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.json({
      success: true,
      message: 'Project updated successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// DELETE
exports.remove = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.json({
      success: true,
      message: 'Project deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};
