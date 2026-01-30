const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  name: { type: String, required: true },
  sku: { type: String, required: true },
  category: { type: String, required: true },
  unit: { type: String, default: 'pcs' },
  batches: [{
    batchNumber: String,
    expiryDate: Date,
    quantity: { type: Number, default: 0 },
    purchaseCost: Number,
    sellingPrice: Number
  }],
  sustainability: {
    co2Factor: { type: Number, default: 0.1 },
    packagingType: { type: String, enum: ['Plastic', 'Paper', 'Glass', 'None'], default: 'Plastic' }
  }
});

module.exports = mongoose.model('Product', productSchema);