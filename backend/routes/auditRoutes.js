const express = require('express');
const router = express.Router();
const auditController = require('../controllers/auditController');

router.post('/create', auditController.createAudit);
router.get('/:id', auditController.getAudit);
router.post('/generate-summary', auditController.generateSummary);

module.exports = router;
