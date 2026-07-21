import styles from './UserInput.module.css';
import { useState } from 'react';

function UserInput({ label, onChange, userInput }) {
  const [inputLessZero, setInputLessZero] = useState(false);

  function handleChangeInput(event) {
    setInputLessZero(event.target.value < 0);
    if (event.target.value >= 0) onChange(event.target.value);
  }
  return (
    <div className={styles['input-element']}>
      <label className={styles['label']}>{label}</label>
      {inputLessZero && (
        <p className={styles['error']}>Please enter a valid number.</p>
      )}
      <input
        required
        className={styles['input']}
        type="number"
        onChange={handleChangeInput}
        value={userInput}
      />
    </div>
  );
}

export default UserInput;
