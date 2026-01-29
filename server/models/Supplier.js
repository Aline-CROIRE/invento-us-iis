const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop' },
  name: String,
  contact: String,
  category: String,
  leadTimeDays: Number
});

module.exports = mongoose.model('Supplier', supplierSchema);