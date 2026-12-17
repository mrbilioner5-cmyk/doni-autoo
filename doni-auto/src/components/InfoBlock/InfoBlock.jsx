import { useState } from 'react';
import CarCard from '../CarCard/CarCard.jsx';
import styles from './InfoBlock.module.css';

export default function InfoBlock({ title, cars, onDetails }) {
  const [search, setSearch] = useState('');
  const [brand, setBrand] = useState('');
  const brands = [...new Set(cars.map(car => car.brand))];
  const filteredCars = cars.filter(car =>
    car.name.toLowerCase().includes(search.trim().toLowerCase()) &&
    (!brand || car.brand === brand)
  );

  return (
    <section className={styles.section} id="cars">
      <h2>{title}</h2>
      <div className={styles.filters}>
        <input aria-label="Поиск автомобиля" placeholder="Поиск автомобиля" value={search} onChange={event => setSearch(event.target.value)} />
        <select aria-label="Марка" value={brand} onChange={event => setBrand(event.target.value)}>
          <option value="">Все марки</option>
          {brands.map(item => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <p className={styles.result} aria-live="polite">Найдено автомобилей: {filteredCars.length} · Цены учебные</p>
      <div className={styles.grid}>
        {filteredCars.map(car => <CarCard key={car.id} car={car} onDetails={onDetails} />)}
      </div>
      {filteredCars.length === 0 && <p className={styles.empty}>Автомобили не найдены. Измените поиск или марку.</p>}
    </section>
  );
}
