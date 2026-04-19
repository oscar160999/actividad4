import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './GameCard.css';

function GameCard({ game }) {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(game);
  };

  return (
    <div className="game-card">
      <div className="game-card-image">
        <img src={game.image} alt={game.title} loading="lazy" />
        <div className="game-overlay">
          <button className="add-cart-btn" onClick={handleAddToCart}>
            🛒 Agregar al carrito
          </button>
        </div>
      </div>
      <div className="game-card-content">
        <h3 className="game-title">{game.title}</h3>
        <div className="game-info">
          <span className="game-rating">⭐ {game.rating}</span>
          <span className="game-price">${game.price}</span>
        </div>
        <p className="game-genre">{game.genre}</p>
        <div className="game-platforms">
          {game.platforms?.slice(0, 2).map(platform => (
            <span key={platform} className="platform-badge">{platform}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GameCard;
