import apiClient from './client';
import { Order, OrderItem } from '../types';

export const createOrder = async (items: { productId: number; quantity: number }[]) => {
  const response = await apiClient.post('/orders', { items });
  return response.data.data as Order;
};

export const getOrder = async (id: number) => {
  const response = await apiClient.get(`/orders/${id}`);
  return response.data.data as Order;
};

export const updateOrderStatus = async (id: number, status: string) => {
  const response = await apiClient.patch(`/orders/${id}/status`, { status });
  return response.data.data as Order;
};

export const getOrders = async (filters?: { status?: string; operatorId?: number }) => {
  const params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.operatorId) params.append('operatorId', String(filters.operatorId));
  const response = await apiClient.get('/orders', { params });
  return response.data.data as Order[];
};

export const deleteOrder = async (id: number) => {
  await apiClient.delete(`/orders/${id}`);
};