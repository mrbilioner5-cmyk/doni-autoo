import { useEffect, useRef } from 'react';
import styles from './Modal.module.css';

export default function Modal({ title, children, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);

  return (
    <dialog ref={dialogRef} className={styles.modal} onCancel={event => { event.preventDefault(); onClose(); }} aria-label={title}>
      <button type="button" className={styles.close} onClick={onClose} aria-label="Закрыть">×</button>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </dialog>
  );
}
