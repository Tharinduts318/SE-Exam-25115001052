import { apiRequest } from './client';

export const registerApi = (payload) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
export const loginApi = (payload) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
export const profileApi = () => apiRequest('/auth/profile');
