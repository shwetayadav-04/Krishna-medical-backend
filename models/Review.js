const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  text:     { type: String, required: true },
  date:     { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);