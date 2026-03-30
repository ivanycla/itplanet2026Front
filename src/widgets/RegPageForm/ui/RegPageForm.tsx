import React, { useState } from "react";
import { employerRegistration, seekerRegistration } from "../api/regApi";
import { useNavigate } from "react-router-dom";
import styles from "./RegPageForm.module.css";
import { Link } from "react-router-dom";


const RegPageForm = () => {
  const [role, setRole] = useState("ROLE_SEEKER");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [name, setName] = useState("");
  const [uni, setUni] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [inn, setInn] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (role === "ROLE_SEEKER") {
        const data = await seekerRegistration({ email, name, pass, uni });
        if (data.token) {
            localStorage.setItem("token",data.token)
          navigate("/");
        }
      } else if (role === "ROLE_EMPLOYER") {
        const data = await employerRegistration({ email, name, companyName, pass, inn });
        if (data.token) {
               localStorage.setItem("token",data.token)
          navigate("/");
        }
      }
    } catch (err) {
      console.error(err);
      // Здесь можно добавить уведомление об ошибке
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Регистрация</h2>

        <div className={styles.roleToggle}>
          <button
            type="button"
            className={`${styles.roleButton} ${role === "ROLE_SEEKER" ? styles.active : ""}`}
            onClick={() => setRole("ROLE_SEEKER")}
          >
            Соискатель
          </button>
          <button
            type="button"
            className={`${styles.roleButton} ${role === "ROLE_EMPLOYER" ? styles.active : ""}`}
            onClick={() => setRole("ROLE_EMPLOYER")}
          >
            Работодатель
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              placeholder="Имя"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <input
              type="password"
              placeholder="Пароль"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          {role === "ROLE_SEEKER" && (
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Университет"
                value={uni}
                onChange={(e) => setUni(e.target.value)}
                required
                className={styles.input}
              />
            </div>
          )}

          {role === "ROLE_EMPLOYER" && (
            <>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  placeholder="Название компании"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                  className={styles.input}
                />
              </div>
              <div className={styles.inputGroup}>
                <input
                  type="text"
                  placeholder="ИНН"
                  value={inn}
                  onChange={(e) => setInn(e.target.value)}
                  required
                  className={styles.input}
                />
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className={styles.submitButton}
          >
            {loading ? "Регистрация..." : "Зарегистрироваться"}
          </button>
          <Link to="/login"
          style={{
            textAlign:"center"
          }}
          >Eсть аккаунт ? Войти </Link>
        </form>
      </div>
    </div>
  );
};

export default RegPageForm;