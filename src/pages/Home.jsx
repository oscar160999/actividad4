import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GameCard from '../components/GameCard';

function Home() {
  const [games, setGames] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Datos mockeados con juegos reales, imágenes y precios
    const mockGames = [
      {
        id: 1,
        title: 'Elden Ring',
        image: 'https://images.rawg.io/media/games/26d/26d490582570e7776085fa2f66f2230e.jpg',
        rating: 4.5,
        genre: 'Action RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 59.99,
        description: 'Elden Ring es un juego de rol de acción en mundo abierto que combina la dificultad característica de FromSoftware con la libertad de exploración.'
      },
      {
        id: 2,
        title: 'The Legend of Zelda: Breath of the Wild',
        image: 'https://images.rawg.io/media/games/b4e/b4e4c64d80ac4c8ef989ce302257caf7.jpg',
        rating: 4.8,
        genre: 'Action-Adventure',
        platforms: ['Nintendo Switch'],
        price: 59.99,
        description: 'Explora el reino de Hyrule en este juego de aventura revolucionario que redefinió el género.'
      },
      {
        id: 3,
        title: 'Cyberpunk 2077',
        image: 'https://images.rawg.io/media/games/511/5118aff5091cb3efecf7eece4b92b5ff.jpg',
        rating: 4.2,
        genre: 'RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 49.99,
        description: 'Vive en el futuro distópico de Night City. Un juego de rol inmersivo con decisiones que importan.'
      },
      {
        id: 4,
        title: 'Hogwarts Legacy',
        image: 'https://images.rawg.io/media/games/f87/f87457e8347484033cb34cde6101d08d.jpg',
        rating: 4.4,
        genre: 'Action RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 39.99,
        description: 'Vive la vida como estudiante en Hogwarts en el siglo XIX. Aprende hechizos y descubre los secretos del mundo mágico.'
      },
      {
        id: 5,
        title: 'Starfield',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.1,
        genre: 'RPG',
        platforms: ['PC', 'Xbox'],
        price: 69.99,
        description: 'Explora el cosmos en este épico RPG de Bethesda. Crea tu personaje y viaja por cientos de sistemas estelares.'
      },
      {
        id: 6,
        title: 'Baldurs Gate 3',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.7,
        genre: 'RPG',
        platforms: ['PC', 'PlayStation'],
        price: 59.99,
        description: 'El legendario RPG de Dungeons & Dragons regresa con una profundidad sin precedentes.'
      },
      {
        id: 7,
        title: 'Final Fantasy XVI',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.3,
        genre: 'Action RPG',
        platforms: ['PlayStation'],
        price: 69.99,
        description: 'La próxima entrega de la icónica serie Final Fantasy con un sistema de combate revolucionario.'
      },
      {
        id: 8,
        title: 'Street Fighter 6',
        image: 'https://images.rawg.io/media/games/713/713269608ba0a67617a69aca9ee06e55.jpg',
        rating: 4.6,
        genre: 'Fighting',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 39.99,
        description: 'El legendario juego de lucha regresa con nuevos personajes y mecánicas.'
      },
      {
        id: 9,
        title: 'The Witcher 3: Wild Hunt',
        image: 'https://images.rawg.io/media/games/26d/26d490582570e7776085fa2f66f2230e.jpg',
        rating: 4.9,
        genre: 'Action RPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 39.99,
        description: 'Vive la aventura de Geralt de Rivia en un mundo abierto lleno de misterios y peligros.'
      },
      {
        id: 10,
        title: 'Hollow Knight: Silksong',
        image: 'https://images.rawg.io/media/games/b4e/b4e4c64d80ac4c8ef989ce302257caf7.jpg',
        rating: 4.4,
        genre: 'Metroidvania',
        platforms: ['PC', 'Nintendo Switch'],
        price: 14.99,
        description: 'Un desafiante juego de exploración lleno de secretos y emocionantes batallas.'
      },
      {
        id: 11,
        title: 'God of War Ragnarök',
        image: 'https://images.rawg.io/media/games/511/5118aff5091cb3efecf7eece4b92b5ff.jpg',
        rating: 4.8,
        genre: 'Action Adventure',
        platforms: ['PlayStation'],
        price: 69.99,
        description: 'La conclusión de la saga nórdica de God of War con batallas épicas.'
      },
      {
        id: 12,
        title: 'Persona 5 Royal',
        image: 'https://images.rawg.io/media/games/f87/f87457e8347484033cb34cde6101d08d.jpg',
        rating: 4.7,
        genre: 'JRPG',
        platforms: ['PC', 'PlayStation', 'Xbox'],
        price: 49.99,
        description: 'Un JRPG estiloso con un elenco memorable y un sistema de combate único.'
      }
    ];

    setTimeout(() => {
      setGames(mockGames);
      setIsLoading(false);
    }, 500);
  }, []);

  if (isLoading) return <div className="loading">Cargando juegos...</div>;

  return (
    <div className="home">
      <h1>🎮 Catálogo de Juegos</h1>
      <p className="catalog-subtitle">Descubre y compra los mejores juegos</p>
      <div className="games-grid">
        {games.map(game => (
          <Link key={game.id} to={`/game/${game.id}`} style={{ textDecoration: 'none' }}>
            <GameCard game={game} />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
