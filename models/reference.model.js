// models/reference.model.js

const mongoose = require('mongoose');

const referenceSchema = new mongoose.Schema({
  name: { type: String },
  testimonial: { type: String },
  position: { type: String },
  company: { type: String }
});

// Return `id` (string) instead of `_id`, and hide `__v`
referenceSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  }
});

module.exports = mongoose.model('Reference', referenceSchema);
