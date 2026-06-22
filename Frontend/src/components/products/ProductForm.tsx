// src/components/products/ProductForm.tsx

import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct, getProducts, getCategories } from '../../api/products';
import { Category } from '../../types';

const ProductForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [form, setForm] = useState({
    name: '',
    sku: '',
    stock: 0,
    minStock: 0,
    price: 0,
    categoryId: 0,
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (isEdit) {
      getProducts()
        .then((products) => {
          const product = products.find((p) => p.id === Number(id));
          if (product) {
            setForm({
              name: product.name,
              sku: product.sku,
              stock: product.stock,
              minStock: product.minStock,
              price: product.price,
              categoryId: product.categoryId,
            });
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id, isEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'categoryId' ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await updateProduct(Number(id), form);
      } else {
        await createProduct(form);
      }
      navigate('/products');
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="empty-message">Cargando...</div>;

  return (
    <div className="product-form-container">
      <h1>{isEdit ? 'Editar' : 'Crear'} Producto</h1>
      <form className="product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="login-label">Nombre</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="login-input"
            required
          />
        </div>
        <div className="form-group">
          <label className="login-label">SKU</label>
          <input
            type="text"
            name="sku"
            value={form.sku}
            onChange={handleChange}
            className="login-input"
            required
          />
        </div>
        <div className="form-group">
          <label className="login-label">Stock</label>
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            className="login-input"
            required
          />
        </div>
        <div className="form-group">
          <label className="login-label">Stock mínimo</label>
          <input
            type="number"
            name="minStock"
            value={form.minStock}
            onChange={handleChange}
            className="login-input"
            required
          />
        </div>
        <div className="form-group">
          <label className="login-label">Precio</label>
          <input
            type="number"
            step="0.01"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="login-input"
            required
          />
        </div>
        <div className="form-group">
          <label className="login-label">Categoría</label>
          <select
            name="categoryId"
            value={form.categoryId}
            onChange={handleChange}
            className="login-input"
            required
          >
            <option value="">Selecciona una categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Guardar
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate('/products')}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;