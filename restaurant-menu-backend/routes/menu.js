const express = require('express');
const jwt = require('jsonwebtoken');
const multer = require('multer'); // Add this
const path = require('path'); // Add this
const MenuItem = require('../models/MenuItem');
const router = express.Router();

// Multer config: Store in uploads/, unique names
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'public/uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// Middleware to verify JWT
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Get all items (public)
router.get('/', async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

// Add item (admin only, with image upload)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    const { name, price, description } = req.body;
    if (!name || !description) {
      return res.status(400).json({ error: 'Name and description are required' });
    }
    let priceObj;
    try {
      priceObj = JSON.parse(price);
    } catch {
      return res.status(400).json({ error: 'Invalid price format' });
    }
    const item = new MenuItem({
      name,
      price: priceObj,
      description,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : ''
    });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    console.error('Add error:', err);
    res.status(400).json({ error: err.message || 'Failed to add item' });
  }
});
// Delete item (admin only)
router.delete('/:id', auth, async (req, res) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;