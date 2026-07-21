import Header from './components/Header';
import Section from './components/Section';
import UserInput from './components/UserInput';
import Results from './components/Results';
import styles from './App.module.css';
import { useState } from 'react';

function App() {
  const [inputs, setInputs] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  function handleInputChange(field, value) {
    setInputs(prev => ({ ...prev, [field]: +value }));
  }

  return (
    <>
      <Header />
      <Section className={styles['user-input']}>
        <div className={styles['input-group']}>
          <UserInput
            userInput={inputs.initialInvestment}
            label="Initial Investment ($)"
            onChange={value => handleInputChange('initialInvestment', value)}
          />
          <UserInput
            userInput={inputs.annualInvestment}
            label="Annual Investment ($)"
            onChange={value => handleInputChange('annualInvestment', value)}
          />
        </div>
        <div className={styles['input-group']}>
          <UserInput
            userInput={inputs.expectedReturn}
            label="Expected Return (%)"
            onChange={value => handleInputChange('expectedReturn', value)}
          />
          <UserInput
            userInput={inputs.duration}
            label="Duration (years)"
            onChange={value => handleInputChange('duration', value)}
          />
        </div>
      </Section>
      <Results userInputs={inputs} />
    </>
  );
}

export default App;
