const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: {
    half: { type: Number, required: true },
    full: { type: Number, required: true }
  },
  description: { type: String, required: true },
  imageUrl: String // Optional
});

module.exports = mongoose.model('MenuItem', menuItemSchema);