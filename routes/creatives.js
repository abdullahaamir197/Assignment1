const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { createCreative, getCreativesByCampaign } = require('../controllers/creativeController');

router.use(auth);

router.post('/', createCreative);
router.get('/campaign/:campaignId', getCreativesByCampaign);

module.exports = router;
