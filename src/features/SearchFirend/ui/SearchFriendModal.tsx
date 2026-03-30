import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { searchUsers, addFriend } from '../api/searchApi';
import SeekerProfileModal from "../../OtherSeekerProfile/ui/SeekerProfileModal";
import styles from "./SearchFriendModal.module.css";

interface SearchFriendsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SearchFriendsModal: React.FC<SearchFriendsModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState<number | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await searchUsers(query);
      setResults(data);
    } catch (err) {
      setError('Не удалось найти пользователей');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFriend = async (friendId: number, e: React.MouseEvent) => {
    e.stopPropagation(); // чтобы не открывать детальный профиль
    setAdding(friendId);
    try {
      const message = await addFriend(friendId);
      alert(message);
      setResults(prev => prev.map(user => user.id === friendId ? { ...user, added: true } : user));
    } catch (err) {
      console.error(err);
      alert('Не удалось добавить в друзья');
    } finally {
      setAdding(null);
    }
  };

  const handleUserClick = (userId: number) => {
    setSelectedUserId(userId);
    setIsProfileModalOpen(true);
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>✕</button>
        <h2 className={styles.title}>Поиск людей</h2>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input
            type="text"
            placeholder="Имя или фамилия"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" disabled={loading} className={styles.searchButton}>
            {loading ? 'Поиск...' : 'Найти'}
          </button>
        </form>

        {error && <div className={styles.error}>{error}</div>}

        <div className={styles.results}>
          {results.length === 0 && !loading && query && (
            <div className={styles.empty}>Ничего не найдено</div>
          )}
          {results.map(user => (
            <div
              key={user.id}
              className={styles.userCard}
              onClick={() => handleUserClick(user.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className={styles.userAvatar}>
                {user.avatarUrl ? (
                  <img src={user.avatarUrl} alt={user.displayName} />
                ) : (
                  <div className={styles.avatarPlaceholder}>👤</div>
                )}
              </div>
              <div className={styles.userInfo}>
                <div className={styles.userName}>{user.displayName}</div>
                <div className={styles.userDetails}>
                  {user.university && <span>{user.university}</span>}
                  {user.graduationYear && <span>{user.graduationYear}</span>}
                </div>
                <div className={styles.userResume}>{user.resumeText?.slice(0, 80)}...</div>
              </div>
              <button
                className={styles.addButton}
                onClick={(e) => handleAddFriend(user.id, e)}
                disabled={adding === user.id || user.added}
              >
                {adding === user.id ? 'Добавление...' : (user.added ? 'Запрос отправлен' : 'Добавить в друзья')}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Детальный профиль */}
      {selectedUserId && (
        <SeekerProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          userId={selectedUserId}
        />
      )}
    </div>,
    document.body
  );
};

export default SearchFriendsModal;