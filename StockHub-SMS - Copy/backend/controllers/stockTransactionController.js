const StockTransaction = require('../models/StockTransaction');
const Product = require('../models/Product');

const getTransactions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.type) {
      filter.transactionType = req.query.type;
    }
    if (req.query.productCode) {
      filter.productCode = req.query.productCode;
    }
    if (req.query.warehouseCode) {
      filter.warehouseCode = req.query.warehouseCode;
    }
    if (req.query.search) {
      filter.$or = [
        { productCode: { $regex: req.query.search, $options: 'i' } },
        { warehouseCode: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const total = await StockTransaction.countDocuments(filter);
    const transactions = await StockTransaction.find(filter)
      .populate('userId', 'fullName email')
      .sort({ transactionDate: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      transactions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

const createTransaction = async (req, res, next) => {
  try {
    const { productCode, transactionType, quantityMoved } = req.body;

    const product = await Product.findOne({ productCode });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (transactionType === 'STOCK_OUT' && product.quantityInStock < quantityMoved) {
      return res.status(400).json({
        message: `Insufficient stock. Available: ${product.quantityInStock}, Requested: ${quantityMoved}`,
      });
    }

    const transaction = await StockTransaction.create({
      ...req.body,
      userId: req.user._id,
    });

    const update = transactionType === 'STOCK_IN'
      ? { $inc: { quantityInStock: quantityMoved } }
      : { $inc: { quantityInStock: -quantityMoved } };

    await Product.findOneAndUpdate({ productCode }, update);

    res.status(201).json({
      message: `${transactionType === 'STOCK_IN' ? 'Stock in' : 'Stock out'} recorded successfully`,
      transaction,
    });
  } catch (error) {
    next(error);
  }
};

const getTransaction = async (req, res, next) => {
  try {
    const transaction = await StockTransaction.findById(req.params.id)
      .populate('userId', 'fullName email');
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }
    res.json({ transaction });
  } catch (error) {
    next(error);
  }
};

const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await StockTransaction.findById(req.params.id);
    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    const reverse = transaction.transactionType === 'STOCK_IN'
      ? { $inc: { quantityInStock: -transaction.quantityMoved } }
      : { $inc: { quantityInStock: transaction.quantityMoved } };

    await Product.findOneAndUpdate({ productCode: transaction.productCode }, reverse);
    await transaction.deleteOne();

    res.json({ message: 'Transaction deleted and stock adjusted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTransactions,
  createTransaction,
  getTransaction,
  deleteTransaction,
};
