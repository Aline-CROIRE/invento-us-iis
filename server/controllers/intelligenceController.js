const Product = require('../models/Product');
const Sale = require('../models/Sale');

exports.getDailyInsights = async (req, res) => {
  try {
    const products = await Product.find({ shopId: req.user.shopId });
    const insights = [];

    const now = new Date();
    const thirtyDaysFromNow = new Date(now.getTime() + (30 * 24 * 60 * 60 * 1000));

    for (const product of products) {
      for (const batch of product.batches) {
        if (batch.quantity > 0 && new Date(batch.expiryDate) <= thirtyDaysFromNow) {
          
          // Logic: Calculate risk
          const potentialLoss = batch.quantity * batch.purchaseCost;
          
          insights.push({
            productId: product._id,
            name: product.name,
            sku: product.sku,
            type: 'EXPIRY_RISK',
            message: `${product.name} (Batch ${batch.batchNumber}) expires on ${new Date(batch.expiryDate).toLocaleDateString()}.`,
            recommendation: `Apply a 25% discount immediately to recover $${(batch.quantity * batch.sellingPrice * 0.75).toFixed(2)}.`,
            priority: potentialLoss > 500 ? 'Critical' : 'Medium',
            impact: `Prevents $${potentialLoss} in total loss.`
          });
        }
      }
    }

    // Sort by priority and return top 2
    const sortedInsights = insights.sort((a, b) => (a.priority === 'Critical' ? -1 : 1));
    res.json(sortedInsights.slice(0, 2));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};