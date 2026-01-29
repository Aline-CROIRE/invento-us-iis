const Product = require('../models/Product');
const Sale = require('../models/Sale');

exports.processSale = async (req, res) => {
  try {
    const { items } = req.body; // Array of {sku, quantity}
    let totalAmount = 0;
    let totalCost = 0;
    const saleItems = [];

    for (const item of items) {
      const product = await Product.findOne({ sku: item.sku, shopId: req.user.shopId });
      if (!product) continue;

      let remaining = item.quantity;
      // FIFO Logic: Sort batches by expiry date
      product.batches.sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

      for (let batch of product.batches) {
        if (remaining <= 0) break;
        const deduct = Math.min(batch.quantity, remaining);
        batch.quantity -= deduct;
        remaining -= deduct;
        
        totalAmount += deduct * batch.sellingPrice;
        totalCost += deduct * batch.purchaseCost;
        
        saleItems.push({
          productId: product._id,
          quantity: deduct,
          priceAtSale: batch.sellingPrice,
          costAtSale: batch.purchaseCost
        });
      }
      await product.save();
    }

    const sale = new Sale({
      shopId: req.user.shopId,
      items: saleItems,
      totalAmount,
      totalProfit: totalAmount - totalCost
    });
    await sale.save();
    res.json(sale);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};