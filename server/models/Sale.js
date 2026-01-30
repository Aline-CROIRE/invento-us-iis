const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop' },
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: Number,
    priceAtSale: Number,
    costAtSale: Number
  }],
  totalAmount: Number,
  totalProfit: Number,
  soldAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Sale', saleSchema);