const Campaign = require('../models/Campaign');

async function createCampaign(req, res) {
  const { campaignName, status } = req.body;
  if (!campaignName) return res.status(400).json({ message: 'campaignName is required' });
  try {
    const campaign = await Campaign.create({ owner: req.user._id, campaignName, status });
    res.status(201).json(campaign);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function getCampaigns(req, res) {
  try {
    const campaigns = await Campaign.find({ owner: req.user._id });
    res.json(campaigns);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function deleteCampaign(req, res) {
  const { id } = req.params;
  try {
    const campaign = await Campaign.findOneAndDelete({ _id: id, owner: req.user._id });
    if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { createCampaign, getCampaigns, deleteCampaign };
