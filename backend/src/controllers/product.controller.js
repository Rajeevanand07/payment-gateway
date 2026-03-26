const Product = require('../models/product.model');

const createProduct = async (req, res) => {
  try {
    const { image, title, description, price:{amount, currency} } = req.body;
    const product = await Product.create({ image, title, description, price: { amount, currency } });
    return res.status(201).json(product);
  } catch (err) {
    console.error('Error creating product', err);
    return res.status(500).json({ message: 'Server error' });
  }
};
 
const getProduct = async (req, res) => {
  try {
    const product = await Product.findOne();
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    // price is stored as given (INR for now)
    return res.json(product);
  } catch (err) {
    console.error('Error fetching product', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// return a single product (e.g. first one) or array as needed
const getFirstProduct = async (req, res) => {
  try {
    const products = await Product.find().limit(1);
    if (products.length === 0) {
      return res.status(404).json({ message: 'No products available' });
    }
    // respond with the single product object (price already stored in correct currency)
    return res.json(products[0]);
  } catch (err) {
    console.error('Error fetching product list', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createProduct,
  getProduct,
  getFirstProduct,
};