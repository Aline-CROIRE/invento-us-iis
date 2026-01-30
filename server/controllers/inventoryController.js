const Product = require('../models/Product');

exports.upsertProduct = async (req, res) => {
  try {
    const { name, sku, category, batch, sustainability } = req.body;
    let product = await Product.findOne({ sku, shopId: req.user.shopId });

    if (product) {
      product.batches.push(batch);
    } else {
      product = new Product({
        shopId: req.user.shopId,
        name, sku, category, batches: [batch], sustainability
      });
    }
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getInventory = async (req, res) => {
  const products = await Product.find({ shopId: req.user.shopId });
  res.json(products);
};