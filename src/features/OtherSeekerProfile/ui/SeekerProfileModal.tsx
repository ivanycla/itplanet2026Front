import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { getSeekerDetailedProfile } from "../api/GetSeekerDetailed";
import styles from './SeekerProfileModal.module.css';

interface SeekerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: number;
}

const SeekerProfileModal: React.FC<SeekerProfileModalProps> = ({ isOpen, onClose, userId }) => {
  const [profile, setProfile] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    setError(null);
    getSeekerDetailedProfile(userId)
      .then(data => {
        setProfile(data.profile);
        setApplications(data.applications || []);
      })
      .catch(err => {
        console.error(err);
        setError('Не удалось загрузить профиль');
      })
      .finally(() => setLoading(false));
  }, [isOpen, userId]);

  if (!isOpen) return null;

  const renderContent = () => {
    if (loading) return <div className={styles.loading}>Загрузка...</div>;
    if (error) return <div className={styles.error}>{error}</div>;
    if (!profile) return null;

    const getStatusClass = (status: string) => {
      switch (status?.toUpperCase()) {
        case 'ACCEPTED': return styles.accepted;
        case 'REJECTED': return styles.rejected;
        case 'RESERVE': return styles.reserve;
        default: return styles.default;
      }
    };
    const getStatusText = (status: string) => {
      switch (status?.toUpperCase()) {
        case 'ACCEPTED': return 'Принят';
        case 'REJECTED': return 'Отклонён';
        case 'RESERVE': return 'Резерв';
        default: return status || 'Новый';
      }
    };

    return (
      <>
        <div className={styles.header}>
          {profile.avatarUrl ? (
            <img src={profile.avatarUrl} alt={profile.displayName} className={styles.avatar} />
          ) : (
            <div className={styles.avatarPlaceholder}>👤</div>
          )}
          <div className={styles.headerInfo}>
            <h2 className={styles.displayName}>{profile.displayName}</h2>
            <div className={styles.email}>{profile.email}</div>
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.detailRow}>
            <span className={styles.label}>Университет:</span>
            <span>{profile.university || '—'}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Год выпуска:</span>
            <span>{profile.graduationYear || '—'}</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>О себе:</span>
            <p className={styles.resumeText}>{profile.resumeText || '—'}</p>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Портфолио:</span>
            {profile.portfolioLinks ? (
              <a href={profile.portfolioLinks} target="_blank" rel="noopener noreferrer">
                {profile.portfolioLinks}
              </a>
            ) : (
              <span>—</span>
            )}
          </div>
          <div className={styles.detailRow}>
            <span className={styles.label}>Статус профиля:</span>
            <span className={profile.isPublic ? styles.public : styles.private}>
              {profile.isPublic ? 'Публичный' : 'Скрытый'}
            </span>
          </div>
        </div>

        {applications.length > 0 && (
          <div className={styles.applications}>
            <h3 className={styles.sectionTitle}>Карьерные интересы</h3>
            <div className={styles.applicationsList}>
              {applications.map(app => (
                <div key={app.opportunityId} className={styles.applicationCard}>
                  <div className={styles.appTitle}>{app.opportunityTitle}</div>
                  <div className={styles.appCompany}>{app.companyName}</div>
                  <span className={`${styles.appStatus} ${getStatusClass(app.status)}`}>
                    {getStatusText(app.status)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </>
    );
  };

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>✕</button>
        {renderContent()}
      </div>
    </div>,
    document.body
  );
};

export default SeekerProfileModal;