import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getOrder, updateOrderStatus } from '../../api/orders';
import { Order } from '../../types';
import { useAuth } from '../../context/AuthContext';

const OrderDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate(); // 👈 Añadir para navegación
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const fetchOrder = async () => {
    try {
      const data = await getOrder(Number(id));
      setOrder(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al cargar el pedido');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleStatusChange = async (newStatus: string) => {
    try {
      await updateOrderStatus(Number(id), newStatus);
      fetchOrder();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Error al actualizar el estado');
    }
  };

  if (loading) return <div className="empty-message">Cargando pedido...</div>;
  if (error) return <div className="empty-message" style={{ color: '#dc2626' }}>{error}</div>;
  if (!order) return <div className="empty-message">Pedido no encontrado</div>;

  const total = order.items.reduce((sum, item) => sum + (item.quantity * item.priceAtOrder), 0);

  return (
    <div>
      {/* Encabezado */}
      <div className="order-detail-header">
        <h1>Detalle del Pedido</h1>
        
      </div>

      {/* Información general */}
      <div className="order-info-card">
        <div className="order-info-row">
          <span className="order-info-label">Estado:</span>
          <span className={`status-badge ${order.status.toLowerCase()}`}>
            {order.status}
          </span>
        </div>
        <div className="order-info-row">
          <span className="order-info-label">Operador:</span>
          <span>{order.operator?.email}</span>
        </div>
        <div className="order-info-row">
          <span className="order-info-label">Fecha:</span>
          <span>{new Date(order.createdAt).toLocaleString()}</span>
        </div>
      </div>

      {/* Tabla de productos */}
      <h3 className="order-items-title">Productos</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Cantidad</th>
              <th>Precio unitario</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.product?.name}</strong></td>
                <td>{item.quantity}</td>
                <td>${item.priceAtOrder.toFixed(2)}</td>
                <td>${(item.quantity * item.priceAtOrder).toFixed(2)}</td>
              </tr>
            ))}
            <tr style={{ fontWeight: 'bold', borderTop: '2px solid #e5e7eb' }}>
              <td colSpan={3} style={{ textAlign: 'right' }}>Total</td>
              <td>${total.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Acciones */}
      <div className="order-actions-bar">
        {/* Botón Volver (siempre visible) */}
        <button
          onClick={() => navigate('/orders')}
          className="btn-back"
        >
          Volver
        </button>

        {/* Botones de estado (solo si no está cancelado) */}
        {order.status !== 'CANCELLED' && (
          <>
            <button
              onClick={() => handleStatusChange('DISPATCHED')}
              className="btn-success"
              disabled={order.status === 'DISPATCHED'}
            >
              {order.status === 'DISPATCHED' ? 'Ya despachado' : 'Despachar'}
            </button>
            <button
              onClick={() => handleStatusChange('CANCELLED')}
              className="btn-danger"
            >
              Cancelar
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default OrderDetail;