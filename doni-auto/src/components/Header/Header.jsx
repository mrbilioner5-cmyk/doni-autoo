import Button from '../Button/Button.jsx';
import styles from './Header.module.css';

export default function Header({ name, user, onLogin, onRegister, onLogout, onProfile }) {
  return (
    <header className={styles.header} id="home">
      <a className={styles.logo} href="#home">{name}</a>
      <nav className={styles.nav} aria-label="Навигация">
        <a href="#home">Главная</a>
        <a href="#cars">Автомобили</a>
        <a href="#contacts">Контакты</a>
      </nav>
      <div className={styles.actions}>
        {user ? <>
          <Button onClick={onProfile}>{user.name}</Button>
          <Button variant="outline" onClick={onLogout}>Выйти</Button>
        </> : <>
          <Button onClick={onLogin}>Войти</Button>
          <Button variant="outline" onClick={onRegister}>Зарегистрироваться</Button>
        </>}
      </div>
    </header>
  );
}
