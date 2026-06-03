const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
} = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
const { productValidation } = require('../middleware/validationMiddleware');

router.use(protect);

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:code', getProduct);
router.post('/', productValidation, createProduct);
router.put('/:code', productValidation, updateProduct);
router.delete('/:code', deleteProduct);

module.exports = router;
