const express = require('express');
const router = express.Router();
const { createProduct, getProduct, getFirstProduct } = require('../controllers/product.controller');

router.post('/', createProduct);
// return the single product for apps with only one
router.get('/', getFirstProduct);
// fetch specific product by id if needed
router.get('/:id', getProduct);

module.exports = router;
