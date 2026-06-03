const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const registerValidation = [
  body('fullName').trim().isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('phone').matches(/^(078|079|072|073)\d{7}$/).withMessage('Phone must be Rwanda format (078/079/072/073 XXXXXXX)'),
  body('securityQuestion').trim().notEmpty().withMessage('Security question is required'),
  body('securityAnswer').trim().notEmpty().withMessage('Security answer is required'),
  handleValidationErrors,
];

const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors,
];

const productValidation = [
  body('productCode').trim().notEmpty().withMessage('Product code is required'),
  body('productName').trim().isLength({ min: 2 }).withMessage('Product name must be at least 2 characters'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('quantityInStock').isInt({ min: 0 }).withMessage('Quantity must be a non-negative number'),
  body('unitPrice').isFloat({ min: 0 }).withMessage('Price must be a non-negative number'),
  body('supplierName').trim().notEmpty().withMessage('Supplier name is required'),
  body('dateReceived').isISO8601().withMessage('Valid date is required'),
  handleValidationErrors,
];

const warehouseValidation = [
  body('warehouseCode').trim().notEmpty().withMessage('Warehouse code is required'),
  body('warehouseName').trim().notEmpty().withMessage('Warehouse name is required'),
  body('warehouseLocation').trim().notEmpty().withMessage('Warehouse location is required'),
  handleValidationErrors,
];

const transactionValidation = [
  body('transactionDate').optional().isISO8601().withMessage('Valid date is required'),
  body('quantityMoved').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('transactionType').isIn(['STOCK_IN', 'STOCK_OUT']).withMessage('Type must be STOCK_IN or STOCK_OUT'),
  body('productCode').trim().notEmpty().withMessage('Product code is required'),
  body('warehouseCode').trim().notEmpty().withMessage('Warehouse code is required'),
  handleValidationErrors,
];

module.exports = {
  registerValidation,
  loginValidation,
  productValidation,
  warehouseValidation,
  transactionValidation,
};
