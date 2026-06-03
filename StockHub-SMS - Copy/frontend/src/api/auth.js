import client from './client';

export const loginUser = (data) => client.post('/auth/login', data);
export const registerUser = (data) => client.post('/auth/register', data);
export const getProfile = () => client.get('/auth/profile');
export const forgotPassword = (data) => client.post('/auth/forgot-password', data);
export const verifySecurity = (data) => client.post('/auth/verify-security', data);
export const resetPassword = (data) => client.post('/auth/reset-password', data);
