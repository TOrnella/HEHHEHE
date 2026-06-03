import client from './client';

export const getWarehouses = (params) => client.get('/warehouses', { params });
export const getWarehouse = (code) => client.get(`/warehouses/${code}`);
export const createWarehouse = (data) => client.post('/warehouses', data);
export const updateWarehouse = (code, data) => client.put(`/warehouses/${code}`, data);
export const deleteWarehouse = (code) => client.delete(`/warehouses/${code}`);
export const getAllWarehouses = () => client.get('/warehouses/all');
