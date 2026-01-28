 // src/models/Item.js
 const mongoose = require('mongoose');
 const itemSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
 });
 module.exports = mongoose.model('Item', itemSchema)