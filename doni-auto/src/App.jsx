import { useState } from 'react';
import Header from './components/Header/Header.jsx';
import HeroBlock from './components/HeroBlock/HeroBlock.jsx';
import InfoBlock from './components/InfoBlock/InfoBlock.jsx';
import Footer from './components/Footer/Footer.jsx';
import AuthForm from './components/AuthForm/AuthForm.jsx';
import CarDetails from './components/CarDetails/CarDetails.jsx';
import Modal from './components/Modal/Modal.jsx';
import { catalog } from './data/cars.js';
import styles from './App.module.css';

const phone = '996706204018';

function readUsers() {
  try {
    const data = JSON.parse(localStorage.getItem('doni-demo-users') || '[]');
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function hashPassword(password, salt) {
  const bytes = new TextEncoder().encode(salt + password);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
}

function welcome() {
  console.log('Добро пожаловать в DONI AUTO!');
}
function sum(a, b) {
  console.log('Сумма:', a + b);
}
welcome();
sum(10, 20);

export default function App({ name }) {
  const [users, setUsers] = useState(readUsers);
  const [email, setEmail] = useState(() => localStorage.getItem('doni-demo-session'));
  const [authMode, setAuthMode] = useState(null);
  const [selectedCar, setSelectedCar] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const user = users.find(item => item.email === email);

  async function authorize(fields, mode) {
    let account = users.find(item => item.email === fields.email);
    if (mode === 'register') {
      if (!fields.name) throw new Error('Введите имя');
      if (account) throw new Error('Этот email уже зарегистрирован');
      const salt = crypto.randomUUID();
      account = { name: fields.name, email: fields.email, salt, hash: await hashPassword(fields.password, salt) };
      const updatedUsers = [...users, account];
      localStorage.setItem('doni-demo-users', JSON.stringify(updatedUsers));
      setUsers(updatedUsers);
      console.log('Регистрация выполнена');
    } else {
      if (!account || account.hash !== await hashPassword(fields.password, account.salt)) {
        throw new Error('Неверный email или пароль');
      }
      console.log('Вход выполнен');
    }
    localStorage.setItem('doni-demo-session', account.email);
    setEmail(account.email);
    setAuthMode(null);
  }

  function logout() {
    localStorage.removeItem('doni-demo-session');
    setEmail(null);
    console.log('Вы вышли из аккаунта');
  }

  function showCar(car) {
    setSelectedCar(car);
    console.log('Вы выбрали автомобиль:', car.name);
  }

  return (
    <div className={styles.app}>
      <Header name={name} user={user} onLogin={() => setAuthMode('login')} onRegister={() => setAuthMode('register')} onLogout={logout} onProfile={() => setProfileOpen(true)} />
      <main>
        <HeroBlock title="Найди автомобиль своей мечты" description="Каталог спортивных автомобилей в Кыргызстане" background="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600" buttonText="Смотреть каталог" />
        <InfoBlock title="Наши автомобили" cars={catalog} onDetails={showCar} />
      </main>
      <Footer name={name} location="Кыргызстан, Бишкек" phone={phone} phoneLabel="+996 706 204 018" year={2026} />

      {authMode && <AuthForm key={authMode} mode={authMode} onClose={() => setAuthMode(null)} onSwitch={setAuthMode} onSubmit={authorize} />}
      {selectedCar && <CarDetails car={selectedCar} phone={phone} onClose={() => setSelectedCar(null)} />}
      {profileOpen && user && <Modal title="Личный профиль" onClose={() => setProfileOpen(false)}>
        <div className={styles.profile}>
          <p>Имя: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Демонстрационный аккаунт</p>
        </div>
      </Modal>}
    </div>
  );
}
