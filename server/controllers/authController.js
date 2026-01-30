const User = require('../models/User');
const Shop = require('../models/Shop');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  try {
    const { name, email, password, role, shopName } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    
    let shopId = null;
    if (role === 'ShopOwner') {
      const newShop = new Shop({ name: shopName });
      const savedShop = await newShop.save();
      shopId = savedShop._id;
    } else if (role === 'Worker') {
      shopId = req.body.shopId; // Assigned by Owner
    }

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role,
      shopId
    });

    await user.save();

    if (role === 'ShopOwner') {
      await Shop.findByIdAndUpdate(shopId, { ownerId: user._id });
    }

    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role, shopId: user.shopId },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: { id: user._id, name: user.name, role: user.role, shopId: user.shopId }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMe = async (req, res) => {
    const user = await User.findById(req.user.id).select('-password').populate('shopId');
    res.json(user);
};