const Sale = require('../models/Sale');
const Waste = require('../models/Waste');
const Product = require('../models/Product');

exports.getDashboardStats = async (req, res) => {
  try {
    const shopId = req.user.shopId;

    // 1. Profit Calculations
    const sales = await Sale.find({ shopId });
    const waste = await Waste.find({ shopId });

    const totalRevenue = sales.reduce((acc, s) => acc + s.totalAmount, 0);
    const totalProfit = sales.reduce((acc, s) => acc + s.totalProfit, 0);
    const totalWasteLoss = waste.reduce((acc, w) => acc + w.valueLost, 0);

    // 2. Sustainability Metrics
    const products = await Product.find({ shopId });
    let totalCo2AtRisk = 0;
    let plasticWasteGrams = 0;

    products.forEach(p => {
      const stockQty = p.batches.reduce((acc, b) => acc + b.quantity, 0);
      totalCo2AtRisk += stockQty * (p.sustainability.co2Factor || 0.1);
      
      if (p.sustainability.packagingType === 'Plastic') {
        plasticWasteGrams += stockQty * 20; // Avg 20g per unit
      }
    });

    res.json({
      financials: {
        revenue: totalRevenue,
        actualProfit: totalProfit - totalWasteLoss,
        lostToWaste: totalWasteLoss
      },
      sustainability: {
        co2AtRisk: totalCo2AtRisk.toFixed(2),
        potentialPlasticWaste: (plasticWasteGrams / 1000).toFixed(2), // in kg
        unit: 'kg'
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};