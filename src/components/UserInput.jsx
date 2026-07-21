import styles from './UserInput.module.css';

function UserInput({ label, onChange }) {
  function handleChange(event) {
    onChange(event.target.value);
  }
  return (
    <div className={styles['input-group']}>
      <p>
        <label className={styles['label']}>{label}</label>
        <input
          required
          className={styles['input']}
          type="number"
          onChange={handleChange}
          min="0"
        />
      </p>
    </div>
  );
}

export default UserInput;
