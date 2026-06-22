import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="text-center mt-20">
      <h1 className="text-4xl font-bold">Bienvenido a StockFlow</h1>
      <p className="mt-4 text-lg">Sistema de gestión de inventario y pedidos</p>
      {isAuthenticated ? (
        <Link to="/products" className="mt-6 inline-block bg-blue-500 text-white px-6 py-3 rounded">
          Ir al panel
        </Link>
      ) : (
        <div className="mt-6 space-x-4">
          <Link to="/login" className="bg-blue-500 text-white px-6 py-3 rounded">Iniciar sesión</Link>
          <Link to="/register" className="bg-gray-500 text-white px-6 py-3 rounded">Registrarse</Link>
        </div>
      )}
    </div>
  );
};

export default Home;