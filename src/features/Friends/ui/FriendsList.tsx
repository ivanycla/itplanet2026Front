import React, { useEffect, useState } from 'react';
import { getFriendsList } from "../api/getAccepteRejectFriends";
import SeekerProfileModal from "../../OtherSeekerProfile/ui/SeekerProfileModal";
import styles from "./FriendsList.module.css";

const FriendsList: React.FC = () => {
  const [friends, setFriends] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const data = await getFriendsList();
        setFriends(data);
      } catch (err) {
        console.error(err);
        setError('Не удалось загрузить список друзей');
      } finally {
        setLoading(false);
      }
    };
    fetchFriends();
  }, []);

  const handleFriendClick = (userId: number) => {
    setSelectedUserId(userId);
    setIsProfileModalOpen(true);
  };

  if (loading) return <div className={styles.loading}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  if (friends.length === 0) {
    return <div className={styles.empty}>У вас пока нет друзей</div>;
  }

  return (
    <>
      <div className={styles.container}>
        <h3 className={styles.title}>Друзья</h3>
        <div className={styles.grid}>
          {friends.map(friend => (
            <div
              key={friend.id}
              className={styles.card}
              onClick={() => handleFriendClick(friend.id)}
              style={{ cursor: 'pointer' }}
            >
              {friend.avatarUrl ? (
                <img src={friend.avatarUrl} alt={friend.displayName} className={styles.avatar} />
              ) : (
                <div className={styles.avatarPlaceholder}>👤</div>
              )}
              <div className={styles.info}>
                <div className={styles.name}>{friend.displayName}</div>
                <div className={styles.email}>{friend.email}</div>
                {friend.university && <div className={styles.university}>{friend.university}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedUserId && (
        <SeekerProfileModal
          isOpen={isProfileModalOpen}
          onClose={() => setIsProfileModalOpen(false)}
          userId={selectedUserId}
        />
      )}
    </>
  );
};

export default FriendsList;