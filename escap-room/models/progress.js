// models/Progress.js
const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  username: String,
  score: Number
});

module.exports = mongoose.model('Progress', progressSchema);
