import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './Navbar.css';

function Navbar() {
  const { getTotalItems } = useContext(CartContext);
  const totalItems = getTotalItems();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎮</span>
          Gamepedia
        </Link>
        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Inicio
          </Link>
          <Link to="/favorites" className="nav-link">
            ❤️ Favoritos
          </Link>
          <Link to="/cart" className="nav-link cart-link">
            <span className="cart-icon">🛒</span>
            <span className="cart-text">Carrito</span>
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
