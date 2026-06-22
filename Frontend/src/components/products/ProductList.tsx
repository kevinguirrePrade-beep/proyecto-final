import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct, getLowStock } from '../../api/products';
import { Product } from '../../types';
import { useAuth } from '../../context/AuthContext';

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [lowStockCount, setLowStockCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchData = async () => {
    try {
      // Obtener productos siempre
      const productsData = await getProducts();
      setProducts(productsData);

      // Intentar obtener bajo stock, pero si falla (por rol), no pasa nada
      try {
        const lowStockData = await getLowStock();
        setLowStockCount(lowStockData.length);
      } catch (err) {
        // Si falla, simplemente ignoramos y dejamos el contador en 0
        console.log('No se pudo obtener bajo stock (probablemente no eres ADMIN)');
      }
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Eliminar producto?')) {
      await deleteProduct(id);
      fetchData();
    }
  };

  if (loading) return <div className="empty-message">Cargando productos...</div>;

  const categoriesCount = new Set(products.map(p => p.categoryId)).size;

  return (
    <div>
      <div className="product-header">
        <h1>StockFlow</h1>
        <p>Gestión de inventario y productos</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📦</span>
          <div className="stat-info">
            <div className="stat-label">Total productos</div>
            <div className="stat-value">{products.length}</div>
          </div>
        </div>
        <div className="stat-card border-red">
          <span className="stat-icon">⚠️</span>
          <div className="stat-info">
            <div className="stat-label">Bajo stock</div>
            <div className="stat-value">{lowStockCount}</div>
          </div>
        </div>
        <div className="stat-card border-green">
          <span className="stat-icon">🏷️</span>
          <div className="stat-info">
            <div className="stat-label">Categorías</div>
            <div className="stat-value">{categoriesCount}</div>
          </div>
        </div>
      </div>

      <div className="product-actions">
        <h2>Productos Registrados</h2>
        {user?.role === 'ADMIN' && (
          <Link to="/products/new" className="btn-primary">
            + Nuevo Producto
          </Link>
        )}
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>SKU</th>
              <th>Stock</th>
              <th>Precio</th>
              <th>Categoría</th>
              {user?.role === 'ADMIN' && <th>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={user?.role === 'ADMIN' ? 7 : 6} className="empty-message">
                  No hay productos cargados.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.sku}</td>
                  <td>
                    <span className={`stock-badge ${p.stock <= p.minStock ? 'low' : 'ok'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td>${p.price.toFixed(2)}</td>
                  <td>{p.category?.name || p.categoryId}</td>
                  {user?.role === 'ADMIN' && (
                    <td>
                      <Link to={`/products/${p.id}/edit`} className="action-link">Editar</Link>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="action-link danger"
                        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductList;