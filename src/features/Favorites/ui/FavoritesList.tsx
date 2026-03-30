import React, { useEffect, useState } from 'react';
import { getFavorites, removeFavorite } from '../api/FavoritesApi';
import styles from './FavoritesList.module.css';
import { Link } from 'react-router-dom';

interface Favorite {
  id: number;
  title: string;
  description: string;
  salary: number;
  city: string;
  type: string;
  workFormat: string;

  // другие поля, которые возвращает сервер
}

const FavoritesList: React.FC = () => {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const data = await getFavorites();
      setFavorites(data);
    } catch (err) {
      console.error(err);
      setError('Не удалось загрузить избранное');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (id: number) => {
    try {
      await removeFavorite(id);
      setFavorites(prev => prev.filter(fav => fav.id !== id));
    } catch (err) {
      console.error(err);
      alert('Не удалось удалить из избранного');
    }
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  if (favorites.length === 0) {
    return <div className={styles.empty}>У вас пока нет избранных вакансий</div>;
  }

  return (
    <div className={styles.container}>
      
      <h2 className={styles.title}>Избранное</h2>
      <div className={styles.grid}>
        {favorites.map(fav => (
            
          <div key={fav.id} className={styles.card}>
            
            <div className={styles.cardHeader}>
                <Link to={`/vacation/${fav.id}`} className={styles.cardLink}>
              <h3 className={styles.titleCard}>{fav.title}</h3>
              </Link>
              <button
                className={styles.removeBtn}
                onClick={() => handleRemove(fav.id)}
                aria-label="Удалить из избранного"
              >
                ❌
              </button>
            </div>
            <div className={styles.cardBody}>
                 <Link to={`/vacation/${fav.id}`} className={styles.cardLink}>
              <div className={styles.meta}>
                <span className={styles.type}>{fav.type}</span>
                <span className={styles.format}>{fav.workFormat}</span>
                <span className={styles.salary}>{fav.salary?.toLocaleString()} ₽</span>
              </div>
              <p className={styles.description}>
                {fav.description?.length > 120
                  ? fav.description.slice(0, 120) + '...'
                  : fav.description}
              </p>
              <div className={styles.location}>📍 {fav.city}</div>
              </Link>
            </div>
            
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default FavoritesList;