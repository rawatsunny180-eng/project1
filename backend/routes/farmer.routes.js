const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const { addCrop, getFarmerCrops } = require('../controllers/farmer.controller');

router.post('/crops', auth, addCrop);
router.get('/crops', auth, getFarmerCrops);

module.exports = router;