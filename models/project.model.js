// models/project.model.js

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String },
  completion: { type: Date },
  description: { type: String },
  image: { type: String }
});

projectSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  }
});

module.exports = mongoose.model('Project', projectSchema);
