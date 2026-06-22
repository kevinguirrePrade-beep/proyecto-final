import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder } from '../../api/orders';
import { getProducts } from '../../api/products';
import { Product } from '../../types';

const OrderCreate = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [items, setItems] = useState<{ productId: number; quantity: number }[]>([]);
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  const addItem = () => {
    if (products.length === 0) {
      setError('No hay productos disponibles. Crea un producto primero.');
      return;
    }
    setItems([...items, { productId: products[0].id, quantity: 1 }]);
    setError('');
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
    setError('');
  };

  const handleChange = (index: number, field: string, value: any) => {
    const newItems = [...items];
    // Asegurar que quantity sea >= 1
    if (field === 'quantity' && value < 1) value = 1;
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setError('Agrega al menos un producto al pedido.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      const order = await createOrder(items);
      navigate(`/orders/${order.id}`);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Error al crear el pedido. Verifica stock.';
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="order-create">
      <h1 className="order-create-title">Crear Pedido</h1>
      <p className="order-create-subtitle">Selecciona los productos y cantidades</p>

      <form className="order-create-form" onSubmit={handleSubmit}>
        {error && <div className="order-create-error">{error}</div>}

        <div className="order-items-list">
          {items.length === 0 ? (
            <p className="empty-message" style={{ padding: '1rem 0' }}>
              No hay productos agregados. Haz clic en "Agregar producto" para comenzar.
            </p>
          ) : (
            items.map((item, index) => {
              const product = products.find(p => p.id === item.productId);
              return (
                <div key={index} className="order-item-row">
                  <div className="order-item-field">
                    <label>Producto</label>
                    <select
                      value={item.productId}
                      onChange={(e) => handleChange(index, 'productId', Number(e.target.value))}
                      className="order-item-select"
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} (Stock: {p.stock})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="order-item-field">
                    <label>Cantidad</label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleChange(index, 'quantity', Number(e.target.value))}
                      className="order-item-input"
                      min="1"
                      step="1"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="order-item-remove"
                  >
                    ✕ Eliminar
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="order-actions">
          <button type="button" onClick={addItem} className="btn-secondary">
            + Agregar producto
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={isSubmitting || items.length === 0}
          >
            {isSubmitting ? 'Creando...' : 'Crear Pedido'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderCreate;