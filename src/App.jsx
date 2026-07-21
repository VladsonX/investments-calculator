import Header from './components/Header';
import Section from './components/Section';
import UserInput from './components/UserInput';
import { useState } from 'react';
import Results from './components/Results';
import { calculateInvestmentResults } from './util/investment';
function App() {
  const [inputs, setInputs] = useState({
    initialInvestment: 0,
    annualInvestment: 0,
    expectedReturn: 0,
    duration: 0,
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
