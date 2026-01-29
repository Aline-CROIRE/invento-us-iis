const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { upsertProduct, getInventory } = require('../controllers/inventoryController');

/**
 * @swagger
 * /api/inventory:
 *   get:
 *     summary: Get all products in shop
 *     security: [{ bearerAuth: [] }]
 */
router.get('/', auth(['ShopOwner', 'Worker']), getInventory);

/**
 * @swagger
 * /api/inventory/add:
 *   post:
 *     summary: Add product or new batch
 *     security: [{ bearerAuth: [] }]
 */
router.post('/add', auth(['ShopOwner', 'Worker']), upsertProduct);

module.exports = router;