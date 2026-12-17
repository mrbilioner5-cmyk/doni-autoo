import Button from '../Button/Button.jsx';
import styles from './Footer.module.css';

export default function Footer({ name, location, phone, phoneLabel, year }) {
  return (
    <footer className={styles.footer} id="contacts">
      <div>
        <h2>{name}</h2>
        <p>{location}</p>
        <p><a href={'tel:+' + phone}>{phoneLabel}</a></p>
      </div>
      <div className={styles.actions}>
        <Button href={'tel:+' + phone}>Позвонить</Button>
        <Button href={'https://wa.me/' + phone} variant="whatsapp" target="_blank">WhatsApp</Button>
      </div>
      <div className={styles.bottom}>
        <span>Учебный проект · {year}</span>
        <a href={import.meta.env.BASE_URL + 'photo-credits.html'}>Источники фотографий</a>
      </div>
    </footer>
  );
}
