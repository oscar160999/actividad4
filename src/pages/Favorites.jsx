import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Favorites.css';

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // Cargar favoritos desde localStorage
    const saved = localStorage.getItem('gamepedia_favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  if (favorites.length === 0) {
    return (
      <div className="favorites">
        <h1>Mis Favoritos</h1>
        <div className="empty-state">
          <div className="empty-icon">❤️</div>
          <p>No has agregado juegos a favoritos aún</p>
          <Link to="/" className="back-to-home">
            Explorar Juegos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites">
      <h1>Mis Favoritos ({favorites.length})</h1>
      <div className="favorites-grid">
        {favorites.map(game => (
          <Link key={game.id} to={`/game/${game.id}`} style={{ textDecoration: 'none' }}>
            <div className="favorite-card">
              <div className="favorite-image">
                <img src={game.image} alt={game.title} />
              </div>
              <div className="favorite-content">
                <h3>{game.title}</h3>
                <p className="favorite-rating">⭐ {game.rating}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
