import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>🛒 Mi Carrito</h1>
        <div className="empty-cart">
          <div className="empty-icon">📦</div>
          <p>Tu carrito está vacío</p>
          <p className="empty-subtitle">¡Agrega algunos juegos para comenzar!</p>
          <Link to="/" className="continue-shopping">
            Continuar Comprando
          </Link>
        </div>
      </div>
    );
  }

  const total = getTotalPrice();

  return (
    <div className="cart-page">
      <h1>🛒 Mi Carrito ({cart.length} juegos)</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="item-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="item-details">
                <h3>{item.title}</h3>
                <p className="item-genre">{item.genre}</p>
                <p className="item-platforms">
                  {item.platforms?.join(', ')}
                </p>
              </div>

              <div className="item-quantity">
                <label>Cantidad:</label>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <input 
                    type="number" 
                    value={item.quantity} 
                    onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                    min="1"
                  />
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>

              <div className="item-price">
                <p className="price-label">Precio unitario</p>
                <p className="price-value">${item.price}</p>
              </div>

              <div className="item-total">
                <p className="price-label">Subtotal</p>
                <p className="price-value">${(item.price * item.quantity).toFixed(2)}</p>
              </div>

              <button 
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
                title="Eliminar del carrito"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Resumen del Pedido</h2>
          <div className="summary-item">
            <span>Subtotal:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-item">
            <span>Envío:</span>
            <span>Gratis</span>
          </div>
          <div className="summary-item">
            <span>Impuestos (10%):</span>
            <span>${(total * 0.1).toFixed(2)}</span>
          </div>
          <div className="summary-total">
            <span>Total:</span>
            <span>${(total * 1.1).toFixed(2)}</span>
          </div>

          <button className="checkout-btn">
            💳 Proceder al Pago
          </button>

          <button className="continue-btn" onClick={() => navigate('/')}>
            Continuar Comprando
          </button>

          <button className="clear-btn" onClick={clearCart}>
            Vaciar Carrito
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
