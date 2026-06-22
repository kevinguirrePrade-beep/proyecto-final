import apiClient from './client';
import { Product, Category } from '../types';


export const getProducts = async (categoryId?: number) => {
  const params = categoryId ? { categoryId } : {};
  const response = await apiClient.get('/products', { params });
  return response.data.data as Product[];
};

export const createProduct = async (product: Omit<Product, 'id' | 'category'> & { categoryId: number }) => {
  const response = await apiClient.post('/products', product);
  return response.data.data as Product;
};

export const updateProduct = async (id: number, product: Partial<Product>) => {
  const response = await apiClient.put(`/products/${id}`, product);
  return response.data.data as Product;
};

export const deleteProduct = async (id: number) => {
  await apiClient.delete(`/products/${id}`);
};

export const getLowStock = async () => {
  const response = await apiClient.get('/products/low-stock');
  return response.data.data as Product[];
};

export const getCategories = async () => {
  const response = await apiClient.get('/products/categories');
  return response.data.data as Category[];
};