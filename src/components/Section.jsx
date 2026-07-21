import UserInput from './UserInput';
import styles from './Section.module.css';

function Section({ children }) {
  return <section className={styles['user-input']}>{children}</section>;
}

export default Section;
