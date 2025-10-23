const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  campaignName: { type: String, required: true },
  status: { type: String, enum: ['Draft', 'Active', 'Completed'], default: 'Draft' },
}, { timestamps: true });

module.exports = mongoose.model('Campaign', campaignSchema);
