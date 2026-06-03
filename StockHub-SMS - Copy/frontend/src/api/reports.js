import client from './client';

export const getInventoryReport = () => client.get('/reports/inventory');
export const getStockMovementReport = (params) => client.get('/reports/stock-movement', { params });
