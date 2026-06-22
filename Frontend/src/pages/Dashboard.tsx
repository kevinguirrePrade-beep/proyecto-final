import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Panel de control</h2>
      <p>Bienvenido, {user?.email}</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Link to="/products" className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">Productos</h3>
          <p>Gestiona el catálogo de productos</p>
        </Link>
        <Link to="/orders" className="bg-white p-6 rounded shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold">Pedidos</h3>
          <p>Crea y administra pedidos</p>
        </Link>
        {user?.role === 'ADMIN' && (
          <Link to="/low-stock" className="bg-white p-6 rounded shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">Bajo Stock</h3>
            <p>Revisa productos con stock crítico</p>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Dashboard;