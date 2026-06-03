const mongoose = require('mongoose');

const stockTransactionSchema = new mongoose.Schema({
  transactionDate: {
    type: Date,
    required: [true, 'Transaction date is required'],
    default: Date.now,
  },
  quantityMoved: {
    type: Number,
    required: [true, 'Quantity moved is required'],
    min: [1, 'Quantity must be at least 1'],
  },
  transactionType: {
    type: String,
    required: [true, 'Transaction type is required'],
    enum: {
      values: ['STOCK_IN', 'STOCK_OUT'],
      message: 'Type must be STOCK_IN or STOCK_OUT',
    },
  },
  productCode: {
    type: String,
    required: [true, 'Product code is required'],
    ref: 'Product',
  },
  warehouseCode: {
    type: String,
    required: [true, 'Warehouse code is required'],
    ref: 'Warehouse',
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
}, { timestamps: true });

module.exports = mongoose.model('StockTransaction', stockTransactionSchema);
