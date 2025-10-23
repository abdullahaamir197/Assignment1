const mongoose = require('mongoose');

const creativeSchema = new mongoose.Schema({
  campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', required: true },
  creativeName: { type: String, required: true },
  content: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Creative', creativeSchema);
