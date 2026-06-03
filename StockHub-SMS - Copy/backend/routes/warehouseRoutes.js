const express = require('express');
const router = express.Router();
const {
  getWarehouses,
  getWarehouse,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse,
  getAllWarehouses,
} = require('../controllers/warehouseController');
const { protect } = require('../middleware/authMiddleware');
const { warehouseValidation } = require('../middleware/validationMiddleware');

router.use(protect);

router.get('/all', getAllWarehouses);
router.get('/', getWarehouses);
router.get('/:code', getWarehouse);
router.post('/', warehouseValidation, createWarehouse);
router.put('/:code', warehouseValidation, updateWarehouse);
router.delete('/:code', deleteWarehouse);

module.exports = router;
