import Header from './components/Header';
import Section from './components/Section';
import UserInput from './components/UserInput';
import { useState } from 'react';
import Results from './components/Results';
import { calculateInvestmentResults } from './util/investment';
function App() {
  // const [initialInvestment, setInitialInvestment] = useState('');
  // const [annualInvestment, setAnnualInvestment] = useState('');
  // const [expectedReturn, setExpectedReturn] = useState('');
  // const [duration, setDuration] = useState('');

  const [inputs, setInputs] = useState({
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: '',
  });

  function handleInputChange(field, value) {
    setInputs(prev => ({ ...prev, [field]: value }));
  }

  const results = calculateInvestmentResults(inputs);

  return (
    <>
      <Header />
      <Section>
        <UserInput
          label="Initial Investment ($)"
          onChange={value => handleInputChange('initialInvestment', value)}
        />
        <UserInput
          label="Annual Investment ($)"
          onChange={value => handleInputChange('annualInvestment', value)}
        />
        <UserInput
          label="Expected Return (%)"
          onChange={value => handleInputChange('expectedReturn', value)}
        />
        <UserInput
          label="Duration (years)"
          onChange={value => handleInputChange('duration', value)}
        />
      </Section>
      <Results results={results} />
    </>
  );
}

export default App;
