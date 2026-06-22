import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrders, deleteOrder } from '../../api/orders';
import { Order } from '../../types';

const OrderList = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    getOrders()
      .then((data) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrders();
  }, []);

const handleDelete = async (id: number) => {
  if (window.confirm('¿Estás seguro de eliminar este pedido?')) {
    try {
      await deleteOrder(id);
      setOrders(orders.filter(order => order.id !== id));
    } catch (error: any) {
      const message = error.response?.data?.message || 'Error al eliminar el pedido';
      alert(message); // Muestra "No tienes permiso para eliminar este pedido"
    }
  }
};

  if (loading) return <div className="empty-message">Cargando pedidos...</div>;

  return (
    <div>
      <div className="order-header">
        <h1>Pedidos</h1>
        <p>Gestión de pedidos y su estado</p>
      </div>

      <div className="order-actions">
        <h2>Lista de Pedidos</h2>
        <Link to="/orders/new" className="btn-secondary">
          + Crear Pedido
        </Link>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              {/* Eliminamos la columna ID */}
              <th>Estado</th>
              <th>Fecha</th>
              <th>Operador</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-message">No hay pedidos registrados.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <span className={`status-badge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleString()}</td>
                  <td>{order.operator?.email}</td>
                  <td>
                    <Link to={`/orders/${order.id}`} className="action-link">Ver</Link>
                    <button
                      onClick={() => handleDelete(order.id)}
                      className="action-link danger"
                      style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderList;