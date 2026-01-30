const mongoose = require('mongoose');

const wasteSchema = new mongoose.Schema({
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop' },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  quantity: Number,
  reason: { type: String, enum: ['Expired', 'Damaged', 'Theft'] },
  valueLost: Number,
  recordedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Waste', wasteSchema);