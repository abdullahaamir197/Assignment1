const Creative = require('../models/Creative');
const Campaign = require('../models/Campaign');

async function createCreative(req, res) {
  const { campaignId, creativeName, content } = req.body;
  if (!campaignId || !creativeName) return res.status(400).json({ message: 'campaignId and creativeName required' });
  try {
    // ensure campaign belongs to user
    const campaign = await Campaign.findOne({ _id: campaignId, owner: req.user._id });
    if (!campaign) return res.status(404).json({ message: 'Campaign not found or not owned by user' });
    const creative = await Creative.create({ campaign: campaignId, creativeName, content });
    res.status(201).json(creative);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getCreativesByCampaign(req, res) {
  const { campaignId } = req.params;
  try {
    // ensure campaign belongs to user
    const campaign = await Campaign.findOne({ _id: campaignId, owner: req.user._id });
    if (!campaign) return res.status(404).json({ message: 'Campaign not found or not owned by user' });
    const creatives = await Creative.find({ campaign: campaignId });
    res.json(creatives);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { createCreative, getCreativesByCampaign };
