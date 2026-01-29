const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getDashboardStats } = require('../controllers/analyticsController');

/**
 * @swagger
 * /api/analytics/dashboard:
 *   get:
 *     summary: Get financial and sustainability metrics
 *     security: [{ bearerAuth: [] }]
 */
router.get('/dashboard', auth(['ShopOwner']), getDashboardStats);

module.exports = router;