import Modal from '../Modal/Modal.jsx';
import Button from '../Button/Button.jsx';
import { fallback } from '../../data/cars.js';
import styles from './CarDetails.module.css';

export default function CarDetails({ car, phone, onClose }) {
  const specs = [
    ['Год дебюта', car.year],
    ['Двигатель', car.engine],
    ['Мощность, л.с.', car.power],
    ['0–100 км/ч, с', car.acceleration],
    ['Макс. скорость, км/ч', car.speed],
    ['Коробка передач', car.transmission],
    ['Привод', car.drive]
  ];

  return (
    <Modal title={car.name} onClose={onClose}>
      <div className={styles.details}>
        <img src={car.image} alt={car.name} onError={event => { if (event.currentTarget.src !== new URL(fallback, document.baseURI).href) event.currentTarget.src = fallback; }} />
        <p>{car.description}</p>
        <dl className={styles.specs}>
          {specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        {car.source && <a href={car.source} target="_blank" rel="noopener noreferrer">Источник характеристик</a>}
        <h3>{car.price.toLocaleString('ru-RU')} $ (учебная цена)</h3>
        <Button href={'https://wa.me/' + phone + '?text=' + encodeURIComponent('Здравствуйте! Интересует ' + car.name)} variant="whatsapp" target="_blank">Узнать в WhatsApp</Button>
        <Button href={'tel:+' + phone}>Позвонить</Button>
      </div>
    </Modal>
  );
}
