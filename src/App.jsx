import Header from './components/Header';
import Section from './components/Section';
import UserInput from './components/UserInput';
import { useState } from 'react';
import Results from './components/Results';
import { calculateInvestmentResults } from './util/investment';
import styles from './App.module.css';
function App() {
  const [inputs, setInputs] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  function handleInputChange(field, value) {
    setInputs(prev => {
      const updatedInputs = { ...prev, [field]: +value };
      return updatedInputs;
    });
  }

  const results = calculateInvestmentResults(inputs);

  return (
    <>
      <Header />
      <Section>
        <div className={styles['input-group']}>
          <UserInput
            value={inputs.initialInvestment}
            label="Initial Investment ($)"
            onChange={value => handleInputChange('initialInvestment', value)}
          />
          <UserInput
            value={inputs.annualInvestment}
            label="Annual Investment ($)"
            onChange={value => handleInputChange('annualInvestment', value)}
          />
        </div>
        <div className={styles['input-group']}>
          <UserInput
            value={inputs.expectedReturn}
            label="Expected Return (%)"
            onChange={value => handleInputChange('expectedReturn', value)}
          />
          <UserInput
            value={inputs.duration}
            label="Duration (years)"
            onChange={value => handleInputChange('duration', value)}
          />
        </div>
      </Section>
      <Results results={results} />
    </>
  );
}

export default App;
