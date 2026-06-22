import React, { useEffect, useState } from 'react';
import { getLowStock } from '../../api/products';
import { Product } from '../../types';

const LowStockReport = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLowStock()
      .then((data) => setProducts(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="empty-message">Cargando productos con bajo stock...</div>;

  return (
    <div>
      {/* Encabezado */}
      <div className="lowstock-header">
        <h1>Reporte de Bajo Stock</h1>
        <p>Productos cuyo stock es igual o inferior al mínimo establecido</p>
      </div>

      {/* Tabla */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>SKU</th>
              <th>Stock actual</th>
              <th>Stock mínimo</th>
              <th>Categoría</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-message">
                  ✅ No hay productos con bajo stock.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td><strong>{p.name}</strong></td>
                  <td>{p.sku}</td>
                  <td>
                    <span className="stock-badge low">{p.stock}</span>
                  </td>
                  <td>{p.minStock}</td>
                  <td>{p.category?.name || p.categoryId}</td>
                  <td>${p.price.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LowStockReport;