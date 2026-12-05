import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">Atelier Tech</Link>
        <nav className="nav-links">
          <NavLink to="/">Boutique</NavLink>
          <NavLink to="/cart">Panier ({count})</NavLink>
          {user ? (
            <>
              <NavLink to="/orders">Mes commandes</NavLink>
              {user.role === 'admin' && <NavLink to="/admin">Administration</NavLink>}
              <button className="link-btn" onClick={handleLogout}>
                Se déconnecter ({user.name})
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login">Se connecter</NavLink>
              <NavLink to="/register">Créer un compte</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
