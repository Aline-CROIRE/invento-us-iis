const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { processSale } = require('../controllers/salesController');

/**
 * @swagger
 * /api/sales:
 *   post:
 *     summary: Record a new sale (FIFO logic)
 *     security: [{ bearerAuth: [] }]
 */
router.post('/', auth(['ShopOwner', 'Worker']), processSale);

module.exports = router;