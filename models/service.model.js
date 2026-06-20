// models/service.model.js

const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: { type: String },
  description: { type: String }
});

serviceSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    delete ret._id;
  }
});

module.exports = mongoose.model('Service', serviceSchema);
