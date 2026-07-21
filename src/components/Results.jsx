import styles from './Results.module.css';
import { formatter } from '../util/investment';

export default function Results({ results }) {
  return (
    <table className={styles.result}>
      <thead className={styles.thead}>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody className={styles.tbody}>
        {results.map(result => {
          const totalInterest = results
            .filter(res => res.year <= result.year)
            .reduce((sum, res) => sum + res.interest, 0);
          const investedCapital = result.valueEndOfYear - totalInterest;

          return (
            <tr key={result.year}>
              <td>{result.year}</td>
              <td>{formatter.format(result.valueEndOfYear)}</td>
              <td>{formatter.format(result.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(investedCapital)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
