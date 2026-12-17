import { useState } from 'react';
import Modal from '../Modal/Modal.jsx';
import Button from '../Button/Button.jsx';
import styles from './AuthForm.module.css';

export default function AuthForm({ mode, onClose, onSwitch, onSubmit }) {
  const register = mode === 'register';
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    setBusy(true);
    setMessage('');
    try {
      await onSubmit({ name: String(fields.get('name') || '').trim(), email: String(fields.get('email')).trim().toLowerCase(), password: String(fields.get('password')) }, mode);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title={register ? 'Регистрация' : 'Вход в аккаунт'} onClose={onClose}>
      <form className={styles.form} onSubmit={submit}>
        {register && <label>Имя<input name="name" required maxLength={60} autoComplete="name" /></label>}
        <label>Email<input type="email" name="email" required autoComplete="email" /></label>
        <label>Пароль<input name="password" type="password" minLength={6} required autoComplete={register ? 'new-password' : 'current-password'} /></label>
        <p className={styles.hint}>Учебная форма. Используйте вымышленный пароль.</p>
        {message && <p className={styles.error} role="alert">{message}</p>}
        <Button type="submit" disabled={busy}>{register ? 'Зарегистрироваться' : 'Войти'}</Button>
        <Button disabled={busy} variant="outline" onClick={() => onSwitch(register ? 'login' : 'register')}>{register ? 'Уже есть аккаунт? Войти' : 'Нет аккаунта? Регистрация'}</Button>
      </form>
    </Modal>
  );
}
