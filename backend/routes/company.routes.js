const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const { searchCrops, buyCrop } = require('../controllers/company.controller');

router.get('/crops', auth, searchCrops);
router.put('/crops/buy/:id', auth, buyCrop);

module.exports = router;