import client from './client';

export const getProducts = (params) => client.get('/products', { params });
export const getProduct = (code) => client.get(`/products/${code}`);
export const createProduct = (data) => client.post('/products', data);
export const updateProduct = (code, data) => client.put(`/products/${code}`, data);
export const deleteProduct = (code) => client.delete(`/products/${code}`);
export const getCategories = () => client.get('/products/categories');
