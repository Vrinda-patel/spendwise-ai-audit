const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');

router.post('/capture', leadController.captureLead);

module.exports = router;
