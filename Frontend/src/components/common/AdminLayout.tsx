import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      {/* Navbar */}
      <nav className="navbar">
        <Link to="/products" className="navbar-brand">StockFlow</Link>
        <div className="navbar-user">
          <span>{user?.email} </span>
          <button onClick={handleLogout} className="navbar-logout">
            Cerrar sesión
          </button>
        </div>
      </nav>

      <div className="container">
        {/* Menú secundario */}
        <div className="admin-nav">
          <Link to="/products">Productos</Link>
          <Link to="/orders">Pedidos</Link>
          {user?.role === 'ADMIN' && (
            <Link to="/low-stock">Bajo Stock</Link>
          )}
        </div>

        {/* Aquí se renderiza el contenido de la ruta anidada */}
        <Outlet />
      </div>
    </div>
  );
};