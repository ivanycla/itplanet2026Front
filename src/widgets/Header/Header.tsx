import React, { useEffect, useState, useRef } from "react";
import { isValidToken } from "../../shared/token/isValidTokenAndRole";
import { useNavigate } from "react-router-dom";
import styles from "./Header.module.css";
import AdminLink from "../../shared/AdminRoute/AdminRoute";
import Notifications from "../../features/Notifications/ui/Notifications"; // путь под ваш проект

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();
  const notificationRef = useRef<HTMLDivElement>(null);

  // Проверка токена
  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(isValidToken(token));
    };
    checkToken();

    window.addEventListener("storage", checkToken);
    return () => window.removeEventListener("storage", checkToken);
  }, []);

  // Закрытие при клике вне панели
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleProfileClick = () => {
    if (isLoggedIn) {
      navigate("/profile");
    } else {
      navigate("/login");
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={() => navigate("/")}>
        BEST JOB
      </div>

      <div className={styles.searchWrapper}>
        <input
          type="text"
          placeholder="Поиск"
          className={styles.searchInput}
        />
      </div>

      <div className={styles.actions}>
        {/* Колокольчик */}
        {isLoggedIn && (
          <div className={styles.notificationWrapper} ref={notificationRef}>
            <button
              className={styles.bellButton}
              onClick={() => setShowNotifications(!showNotifications)}
            >
              🔔
            </button>
            {showNotifications && (
              <div className={styles.notificationsPanel}>
                <Notifications />
              </div>
            )}
          </div>
        )}

        <button onClick={handleProfileClick} className={styles.profileButton}>
          {isLoggedIn ? "Профиль" : "Войти"}
        </button>
        <AdminLink />
      </div>
    </header>
  );
};

export default Header;