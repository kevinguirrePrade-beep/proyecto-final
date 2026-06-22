import apiClient from './client';

export const login = async (email: string, password: string) => {
  const response = await apiClient.post('/auth/login', { email, password });
  return response.data.data; // { user, token }
};

export const register = async (email: string, password: string, role?: string) => {
  const response = await apiClient.post('/auth/register', { email, password, role });
  return response.data.data; // { id, email, role }
};