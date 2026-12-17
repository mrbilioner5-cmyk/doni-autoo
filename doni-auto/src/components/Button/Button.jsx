import styles from './Button.module.css';

export default function Button({ children, onClick, href, variant = 'primary', type = 'button', disabled = false, target }) {
  const className = styles.button + ' ' + styles[variant];

  if (href) {
    return <a className={className} href={href} target={target} rel={target === '_blank' ? 'noopener noreferrer' : undefined}>{children}</a>;
  }

  return <button className={className} onClick={onClick} type={type} disabled={disabled}>{children}</button>;
}
