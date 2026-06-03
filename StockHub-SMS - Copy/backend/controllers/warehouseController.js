const Warehouse = require('../models/Warehouse');

const getWarehouses = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.search) {
      filter.$or = [
        { warehouseName: { $regex: req.query.search, $options: 'i' } },
        { warehouseCode: { $regex: req.query.search, $options: 'i' } },
        { warehouseLocation: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const total = await Warehouse.countDocuments(filter);
    const warehouses = await Warehouse.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      warehouses,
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

const getWarehouse = async (req, res, next) => {
  try {
    const warehouse = await Warehouse.findOne({ warehouseCode: req.params.code });
    if (!warehouse) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }
    res.json({ warehouse });
  } catch (error) {
    next(error);
  }
};

const createWarehouse = async (req, res, next) => {
  try {
    const existing = await Warehouse.findOne({ warehouseCode: req.body.warehouseCode });
    if (existing) {
      return res.status(400).json({ message: 'Warehouse code already exists' });
    }

    const warehouse = await Warehouse.create(req.body);
    res.status(201).json({ message: 'Warehouse created successfully', warehouse });
  } catch (error) {
    next(error);
  }
};

const updateWarehouse = async (req, res, next) => {
  try {
    const warehouse = await Warehouse.findOne({ warehouseCode: req.params.code });
    if (!warehouse) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }

    if (req.body.warehouseCode && req.body.warehouseCode !== req.params.code) {
      const existing = await Warehouse.findOne({ warehouseCode: req.body.warehouseCode });
      if (existing) {
        return res.status(400).json({ message: 'Warehouse code already in use' });
      }
    }

    Object.assign(warehouse, req.body);
    await warehouse.save();
    res.json({ message: 'Warehouse updated successfully', warehouse });
  } catch (error) {
    next(error);
  }
};

const deleteWarehouse = async (req, res, next) => {
  try {
    const warehouse = await Warehouse.findOne({ warehouseCode: req.params.code });
    if (!warehouse) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }

    await warehouse.deleteOne();
    res.json({ message: 'Warehouse deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const getAllWarehouses = async (req, res, next) => {
  try {
    const warehouses = await Warehouse.find().sort({ warehouseName: 1 });
    res.json({ warehouses });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWarehouses,
  getWarehouse,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse,
  getAllWarehouses,
};
