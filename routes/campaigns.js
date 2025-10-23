const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createCampaign, getCampaigns, deleteCampaign } = require('../controllers/campaignController');

router.use(auth);

router.post('/', createCampaign);
router.get('/', getCampaigns);
router.delete('/:id', deleteCampaign);

module.exports = router;
