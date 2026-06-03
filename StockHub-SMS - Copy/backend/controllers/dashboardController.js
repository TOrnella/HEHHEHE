const Product = require('../models/Product');
const Warehouse = require('../models/Warehouse');
const StockTransaction = require('../models/StockTransaction');
const User = require('../models/User');

const getDashboard = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalWarehouses = await Warehouse.countDocuments();
    const totalUsers = await User.countDocuments();

    const stockInCount = await StockTransaction.countDocuments({ transactionType: 'STOCK_IN' });
    const stockOutCount = await StockTransaction.countDocuments({ transactionType: 'STOCK_OUT' });

    const totalStockValue = await Product.aggregate([
      {
        $group: {
          _id: null,
          totalValue: { $sum: { $multiply: ['$quantityInStock', '$unitPrice'] } },
        },
      },
    ]);

    const lowStockProducts = await Product.countDocuments({ quantityInStock: { $lte: 10 } });

    const recentTransactions = await StockTransaction.find()
      .populate('userId', 'fullName')
      .sort({ createdAt: -1 })
      .limit(5);

    const categoryDistribution = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          totalStock: { $sum: '$quantityInStock' },
        },
      },
      { $sort: { count: -1 } },
    ]);

    res.json({
      stats: {
        totalProducts,
        totalWarehouses,
        totalUsers,
        stockInCount,
        stockOutCount,
        totalStockValue: totalStockValue[0]?.totalValue || 0,
        lowStockProducts,
      },
      recentTransactions,
      categoryDistribution,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
