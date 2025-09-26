import React, { useState, useMemo } from 'react';
import { CalculatorType } from '../types';
import { calculateInflation, formatCurrency } from '../utils/calculations';
import CalculatorCard from './common/CalculatorCard';
import InputSlider from './common/InputSlider';
import { InflationIcon } from './common/Icons';

interface InflationCalculatorProps {
  onSave: (data: any) => void;
}

const InflationCalculator: React.FC<InflationCalculatorProps> = ({ onSave }) => {
  const [initialAmount, setInitialAmount] = useState(100000);
  const [inflationRate, setInflationRate] = useState(6);
  const [years, setYears] = useState(10);

  const { futureValue, purchasingPower } = useMemo(
    () => calculateInflation(initialAmount, inflationRate, years),
    [initialAmount, inflationRate, years]
  );
  
  const handleSaveClick = () => {
    onSave({
      type: CalculatorType.Inflation,
      inputs: {
        'Current Amount': initialAmount,
        'Inflation Rate (%)': inflationRate,
        'Time Period (Years)': years,
      },
      results: {
        'Future Value': futureValue,
        'Purchasing Power': purchasingPower,
      }
    });
  };

  return (
    <CalculatorCard>
      <div className="flex items-center gap-4 mb-6">
        <div className="text-brand-primary"><InflationIcon className="w-8 h-8"/></div>
        <h2 className="text-2xl font-bold text-text-primary">Inflation Calculator</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <InputSlider
            label="Current Amount (₹)"
            value={initialAmount}
            onChange={setInitialAmount}
            min={1000}
            max={10000000}
            step={1000}
            tooltipText="The current value of money you want to project."
          />
          <InputSlider
            label="Expected Annual Inflation (%)"
            value={inflationRate}
            onChange={setInflationRate}
            min={1}
            max={20}
            step={0.25}
            unit="%"
            tooltipText="The average annual rate of inflation."
          />
          <InputSlider
            label="Time Period (Years)"
            value={years}
            onChange={setYears}
            min={1}
            max={50}
            step={1}
            unit="Yrs"
            tooltipText="The number of years into the future."
          />
           <button
            onClick={handleSaveClick}
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Save Calculation
          </button>
        </div>
        
        <div className="space-y-6 bg-background-primary p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-center text-text-primary mb-4">Results</h3>
          <div className="text-center p-4">
            <p className="text-text-secondary">In {years} years, to buy what {formatCurrency(initialAmount)} buys today, you will need:</p>
            <p className="text-3xl font-bold text-brand-primary mt-2">{formatCurrency(futureValue)}</p>
          </div>
          <div className="text-center p-4">
            <p className="text-text-secondary">In {years} years, {formatCurrency(initialAmount)} will only have the purchasing power of:</p>
            <p className="text-3xl font-bold text-accent mt-2">{formatCurrency(purchasingPower)}</p>
          </div>
        </div>
      </div>
    </CalculatorCard>
  );
};

export default InflationCalculator;