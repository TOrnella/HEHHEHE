const express = require('express');
const router = express.Router();
const {
  getTransactions,
  createTransaction,
  getTransaction,
  deleteTransaction,
} = require('../controllers/stockTransactionController');
const { protect } = require('../middleware/authMiddleware');
const { transactionValidation } = require('../middleware/validationMiddleware');

router.use(protect);

router.get('/', getTransactions);
router.get('/:id', getTransaction);
router.post('/', transactionValidation, createTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;
