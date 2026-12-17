import Button from '../Button/Button.jsx';
import styles from './HeroBlock.module.css';

export default function HeroBlock({ title, description, background, buttonText }) {
  return (
    <section className={styles.hero} style={{ backgroundImage: 'linear-gradient(90deg, #101010e8, #10101033), url("' + background + '")' }}>
      <div className={styles.content}>
        <h1>{title}</h1>
        <p>{description}</p>
        <Button href="#cars">{buttonText}</Button>
      </div>
    </section>
  );
}
