const express = require('express');
const router = express.Router();
const {
  getInventoryReport,
  getStockMovementReport,
} = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/inventory', protect, getInventoryReport);
router.get('/stock-movement', protect, getStockMovementReport);

module.exports = router;
