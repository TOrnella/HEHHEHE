const Product = require('../models/Product');
const StockTransaction = require('../models/StockTransaction');

const getInventoryReport = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ category: 1, productName: 1 });

    const report = products.map((p) => ({
      productCode: p.productCode,
      productName: p.productName,
      category: p.category,
      quantityInStock: p.quantityInStock,
      unitPrice: p.unitPrice,
      totalValue: (p.quantityInStock * p.unitPrice).toFixed(2),
      supplierName: p.supplierName,
      dateReceived: p.dateReceived,
    }));

    const summary = {
      totalProducts: products.length,
      totalItems: products.reduce((sum, p) => sum + p.quantityInStock, 0),
      totalValue: products.reduce((sum, p) => sum + p.quantityInStock * p.unitPrice, 0).toFixed(2),
      generatedAt: new Date().toISOString(),
    };

    res.json({ report, summary });
  } catch (error) {
    next(error);
  }
};

const getStockMovementReport = async (req, res, next) => {
  try {
    const { startDate, endDate, type } = req.query;

    const filter = {};
    if (startDate || endDate) {
      filter.transactionDate = {};
      if (startDate) filter.transactionDate.$gte = new Date(startDate);
      if (endDate) filter.transactionDate.$lte = new Date(endDate);
    }
    if (type) filter.transactionType = type;

    const transactions = await StockTransaction.find(filter)
      .populate('userId', 'fullName')
      .sort({ transactionDate: -1 });

    const stockIn = transactions.filter((t) => t.transactionType === 'STOCK_IN');
    const stockOut = transactions.filter((t) => t.transactionType === 'STOCK_OUT');

    const summary = {
      totalTransactions: transactions.length,
      totalStockIn: stockIn.reduce((sum, t) => sum + t.quantityMoved, 0),
      totalStockOut: stockOut.reduce((sum, t) => sum + t.quantityMoved, 0),
      stockInCount: stockIn.length,
      stockOutCount: stockOut.length,
      generatedAt: new Date().toISOString(),
    };

    res.json({ transactions, summary });
  } catch (error) {
    next(error);
  }
};

module.exports = { getInventoryReport, getStockMovementReport };
