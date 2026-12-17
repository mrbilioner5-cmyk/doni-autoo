import Button from '../Button/Button.jsx';
import { fallback } from '../../data/cars.js';
import styles from './CarCard.module.css';

export default function CarCard({ car, onDetails }) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={car.image} alt={car.name} loading="lazy" onError={event => { if (event.currentTarget.src !== new URL(fallback, document.baseURI).href) event.currentTarget.src = fallback; }} />
      <div className={styles.content}>
        <p className={styles.brand}>{car.brand} · {car.year}</p>
        <h3>{car.name}</h3>
        <p className={styles.specs}>{car.engine} · {car.power} л.с.</p>
        <div className={styles.bottom}>
          <strong>{car.price.toLocaleString('ru-RU')} $</strong>
          <Button onClick={() => onDetails(car)}>Подробнее</Button>
        </div>
      </div>
    </article>
  );
}
