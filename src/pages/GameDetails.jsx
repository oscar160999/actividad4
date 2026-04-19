import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './GameDetails.css';

function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const [game, setGame] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    // Datos mockeados de detalle
    const allGames = [
      {
        id: 1,
        title: 'Elden Ring',
        image: 'https://images.rawg.io/media/games/26d/26d490582570e7776085fa2f66f2230e.jpg',
        rating: 4.5,
        genre: 'Action RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 59.99,
        description: 'Elden Ring es un juego de rol de acción en mundo abierto que combina la dificultad característica de FromSoftware con la libertad de exploración. Colaboración entre Hidetaka Miyazaki y George R.R. Martin.',
        releaseDate: '2022-02-25',
        developer: 'FromSoftware',
        publisher: 'Bandai Namco'
      },
      {
        id: 2,
        title: 'The Legend of Zelda: Breath of the Wild',
        image: 'https://images.rawg.io/media/games/b4e/b4e4c64d80ac4c8ef989ce302257caf7.jpg',
        rating: 4.8,
        genre: 'Action-Adventure',
        platforms: ['Nintendo Switch'],
        price: 59.99,
        description: 'Explora el reino de Hyrule en este juego de aventura revolucionario que redefinió el género. Con libertad total de exploración y resolución de puzzles.',
        releaseDate: '2017-03-03',
        developer: 'Nintendo EPD',
        publisher: 'Nintendo'
      },
      {
        id: 3,
        title: 'Cyberpunk 2077',
        image: 'https://images.rawg.io/media/games/511/5118aff5091cb3efecf7eece4b92b5ff.jpg',
        rating: 4.2,
        genre: 'RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 49.99,
        description: 'Vive en el futuro distópico de Night City. Un juego de rol inmersivo con decisiones que importan y múltiples caminos hacia el final.',
        releaseDate: '2020-12-10',
        developer: 'CD Projekt Red',
        publisher: 'CD Projekt'
      },
      {
        id: 4,
        title: 'Hogwarts Legacy',
        image: 'https://images.rawg.io/media/games/f87/f87457e8347484033cb34cde6101d08d.jpg',
        rating: 4.4,
        genre: 'Action RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 39.99,
        description: 'Vive la vida como estudiante en Hogwarts en el siglo XIX. Aprende hechizos, cultiva amistades y descubre los secretos del mundo mágico.',
        releaseDate: '2023-02-10',
        developer: 'Avalanche Software',
        publisher: 'Warner Bros'
      },
      {
        id: 5,
        title: 'Starfield',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.1,
        genre: 'RPG',
        platforms: ['PC', 'Xbox'],
        price: 69.99,
        description: 'Explora el cosmos en este épico RPG de Bethesda. Crea tu personaje y viaja por cientos de sistemas estelares.',
        releaseDate: '2023-09-06',
        developer: 'Bethesda Game Studios',
        publisher: 'Microsoft'
      },
      {
        id: 6,
        title: 'Baldurs Gate 3',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.7,
        genre: 'RPG',
        platforms: ['PC', 'PlayStation'],
        price: 59.99,
        description: 'El legendario RPG de Dungeons & Dragons regresa con una profundidad sin precedentes. Tus decisiones moldean la historia.',
        releaseDate: '2023-08-03',
        developer: 'Larian Studios',
        publisher: 'Larian Studios'
      },
      {
        id: 7,
        title: 'Final Fantasy XVI',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.3,
        genre: 'Action RPG',
        platforms: ['PlayStation'],
        price: 69.99,
        description: 'La próxima entrega de la icónica serie Final Fantasy con un sistema de combate revolucionario.',
        releaseDate: '2023-06-22',
        developer: 'Square Enix',
        publisher: 'Square Enix'
      },
      {
        id: 8,
        title: 'Street Fighter 6',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.6,
        genre: 'Fighting',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 39.99,
        description: 'El legendario juego de lucha regresa con nuevos personajes, mecánicas y un mundo lleno de contenido.',
        releaseDate: '2023-06-02',
        developer: 'Capcom',
        publisher: 'Capcom'
      },
      {
        id: 9,
        title: 'The Witcher 3: Wild Hunt',
        image: 'https://images.rawg.io/media/games/26d/26d490582570e7776085fa2f66f2230e.jpg',
        rating: 4.9,
        genre: 'Action RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 39.99,
        description: 'Vive la aventura de Geralt de Rivia en un mundo abierto lleno de misterios y peligros.',
        releaseDate: '2015-05-19',
        developer: 'CD Projekt Red',
        publisher: 'CD Projekt'
      },
      {
        id: 10,
        title: 'Hollow Knight: Silksong',
        image: 'https://images.rawg.io/media/games/b4e/b4e4c64d80ac4c8ef989ce302257caf7.jpg',
        rating: 4.4,
        genre: 'Metroidvania',
        platforms: ['PC', 'Nintendo Switch'],
        price: 14.99,
        description: 'Un desafiante juego de exploración lleno de secretos y emocionantes batallas.',
        releaseDate: '2024-02-14',
        developer: 'Team Cherry',
        publisher: 'Team Cherry'
      },
      {
        id: 11,
        title: 'God of War Ragnarök',
        image: 'https://images.rawg.io/media/games/511/5118aff5091cb3efecf7eece4b92b5ff.jpg',
        rating: 4.8,
        genre: 'Action Adventure',
        platforms: ['PlayStation'],
        price: 69.99,
        description: 'La conclusión de la saga nórdica de God of War con batallas épicas.',
        releaseDate: '2023-11-09',
        developer: 'Santa Monica Studio',
        publisher: 'Sony'
      },
      {
        id: 12,
        title: 'Persona 5 Royal',
        image: 'https://images.rawg.io/media/games/f87/f87457e8347484033cb34cde6101d08d.jpg',
        rating: 4.7,
        genre: 'JRPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 49.99,
        description: 'Un JRPG estiloso con un elenco memorable y un sistema de combate único.',
        releaseDate: '2022-01-21',
        developer: 'Atlus',
        publisher: 'Atlus'
      }
    ];

    setTimeout(() => {
      const foundGame = allGames.find(g => g.id === parseInt(id));
      if (foundGame) {
        setGame(foundGame);
      }
      setIsLoading(false);
    }, 300);
  }, [id]);

  const handleAddToCart = () => {
    if (game) {
      addToCart(game);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  if (isLoading) return <div className="loading">Cargando detalles...</div>;
  if (!game) return (
    <div className="error">
      <h2>Juego no encontrado</h2>
      <button onClick={() => navigate('/')}>Volver al inicio</button>
    </div>
  );

  return (
    <div className="game-details">
      <button onClick={() => navigate('/')} className="back-button">← Volver</button>
      
      <div className="details-container">
        <div className="details-image">
          <img src={game.image} alt={game.title} />
          <div className="price-tag">${game.price}</div>
        </div>

        <div className="details-content">
          <h1>{game.title}</h1>
          
          <div className="details-rating">
            <span className="rating-stars">⭐ {game.rating}/5</span>
          </div>

          <div className="details-info">
            <div className="info-item">
              <label>Género:</label>
              <span>{game.genre}</span>
            </div>
            <div className="info-item">
              <label>Desarrollador:</label>
              <span>{game.developer}</span>
            </div>
            <div className="info-item">
              <label>Publicador:</label>
              <span>{game.publisher}</span>
            </div>
            <div className="info-item">
              <label>Fecha de Lanzamiento:</label>
              <span>{new Date(game.releaseDate).toLocaleDateString('es-ES')}</span>
            </div>
            <div className="info-item">
              <label>Plataformas:</label>
              <div className="platforms-list">
                {game.platforms.map(platform => (
                  <span key={platform} className="platform-tag">{platform}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="details-description">
            <h3>Descripción</h3>
            <p>{game.description}</p>
          </div>

          <div className="action-buttons">
            <button 
              className={`add-cart-btn ${added ? 'added' : ''}`}
              onClick={handleAddToCart}
            >
              {added ? '✓ Agregado al carrito' : '🛒 Agregar al Carrito'}
            </button>
            <button className="wishlist-btn">❤️ Agregar a Favoritos</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GameDetails;
