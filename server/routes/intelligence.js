const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getDailyInsights } = require('../controllers/intelligenceController');

/**
 * @swagger
 * /api/intelligence/daily:
 *   get:
 *     summary: Get top 2 actionable AI recommendations
 *     security: [{ bearerAuth: [] }]
 */
router.get('/daily', auth(['ShopOwner', 'Worker']), getDailyInsights);

module.exports = router;