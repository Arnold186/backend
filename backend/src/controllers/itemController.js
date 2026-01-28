const Item = require('../model/item');
const Product = require('../model/Product');

exports.createItem = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    res.setHeader('Content-Type', 'application/json');
    const item = await Item.create({ name, description });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

exports.getItems = async (req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

exports.getItemById = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) {
      res.status(404);
      throw new Error('Item not found');
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

exports.updateItem = async (req, res, next) => {
  try {
    const updated = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      res.status(404);
      throw new Error('Item not found');
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteItem = async (req, res, next) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404);
      throw new Error('Item not found');
    }
    res.json({ message: 'Item removed' });
  } catch (err) {
    next(err);
  }
};