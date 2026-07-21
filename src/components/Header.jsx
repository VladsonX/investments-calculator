import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <img
        className={styles.img}
        src="investment-calculator-logo.png"
        alt="Investment Calculator Logo"
      />
      <h1 className={styles.title}>React Investment Calculator</h1>
    </header>
  );
}
