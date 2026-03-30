import React, { useState } from "react";
import { loginApi } from "../api/loginApi";
import { Link, useNavigate } from "react-router-dom";
import styles from "./LoginForm.module.css";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginApi({ email, pass });
      if (data.token !== "") {
        localStorage.setItem("token", data.token);
        navigate("/");
      }
    } catch (error) {
      console.error(error);
      // здесь можно добавить уведомление об ошибке
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Вход в аккаунт</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <input
              type="email"
              className={styles.input}
              placeholder="Почта"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <input
              type="password"
              className={styles.input}
              placeholder="Пароль"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? "Вход..." : "Войти"}
          </button>
          <Link to="/registration" style={{
            textAlign:"center"
          }}>Нету аккаунта ? Зарегистрироваться</Link>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;