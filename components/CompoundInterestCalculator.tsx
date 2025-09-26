import React, { useState, useMemo } from 'react';
import { CalculatorType } from '../types';
import { calculateCompoundInterest, formatCurrency } from '../utils/calculations';
import CalculatorCard from './common/CalculatorCard';
import InputSlider from './common/InputSlider';
import Tooltip from './common/Tooltip';
import { CompoundInterestIcon } from './common/Icons';

interface CompoundInterestCalculatorProps {
  onSave: (data: any) => void;
}

const CompoundInterestCalculator: React.FC<CompoundInterestCalculatorProps> = ({ onSave }) => {
  const [principal, setPrincipal] = useState(100000);
  const [annualRate, setAnnualRate] = useState(8);
  const [years, setYears] = useState(10);
  const [compoundsPerYear, setCompoundsPerYear] = useState(4); // Quarterly

  const { totalAmount, totalInterest } = useMemo(
    () => calculateCompoundInterest(principal, annualRate, compoundsPerYear, years),
    [principal, annualRate, compoundsPerYear, years]
  );
  
  const handleSaveClick = () => {
    onSave({
      type: CalculatorType.CompoundInterest,
      inputs: {
        'Principal Amount': principal,
        'Annual Rate (%)': annualRate,
        'Compounding Frequency': compoundsPerYear === 1 ? 'Annually' : compoundsPerYear === 2 ? 'Semi-Annually' : compoundsPerYear === 4 ? 'Quarterly' : 'Monthly',
        'Time Period (Years)': years,
      },
      results: {
        'Total Amount': totalAmount,
        'Total Interest': totalInterest,
      }
    });
  };

  const compoundingOptions = [
    { label: 'Annually', value: 1 },
    { label: 'Semi-Annually', value: 2 },
    { label: 'Quarterly', value: 4 },
    { label: 'Monthly', value: 12 },
  ];

  return (
    <CalculatorCard>
       <div className="flex items-center gap-4 mb-6">
        <div className="text-brand-primary"><CompoundInterestIcon className="w-8 h-8"/></div>
        <h2 className="text-2xl font-bold text-text-primary">Compound Interest Calculator</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <InputSlider
            label="Principal Amount (₹)"
            value={principal}
            onChange={setPrincipal}
            min={1000}
            max={10000000}
            step={1000}
            tooltipText="The initial amount of money you are investing."
          />
          <InputSlider
            label="Annual Interest Rate (%)"
            value={annualRate}
            onChange={setAnnualRate}
            min={1}
            max={30}
            step={0.5}
            unit="%"
            tooltipText="The annual interest rate for the investment."
          />
          <InputSlider
            label="Time Period (Years)"
            value={years}
            onChange={setYears}
            min={1}
            max={50}
            step={1}
            unit="Yrs"
            tooltipText="The number of years the money is invested for."
          />
          <div>
            <label className="flex items-center text-sm font-medium text-text-secondary mb-2">
              Compounding Frequency
              <Tooltip text="How often the interest is calculated and added to the principal." />
            </label>
            <div className="flex flex-wrap gap-2">
              {compoundingOptions.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => setCompoundsPerYear(opt.value)}
                  className={`px-4 py-2 text-sm rounded-lg transition-colors ${compoundsPerYear === opt.value ? 'bg-brand-primary text-white' : 'bg-card-bg text-text-secondary hover:bg-background-primary'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <button
            onClick={handleSaveClick}
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Save Calculation
          </button>
        </div>
        
        <div className="space-y-6 bg-background-primary p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-center text-text-primary mb-4">Results</h3>
          <div className="flex justify-between items-center py-3 border-b border-card-border">
            <span className="text-text-secondary">Principal Amount</span>
            <span className="font-bold text-lg text-text-primary">{formatCurrency(principal)}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-card-border">
            <span className="text-text-secondary">Total Interest</span>
            <span className="font-bold text-lg text-accent">{formatCurrency(totalInterest)}</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-text-secondary">Total Amount</span>
            <span className="font-bold text-2xl text-brand-primary">{formatCurrency(totalAmount)}</span>
          </div>
        </div>
      </div>
    </CalculatorCard>
  );
};

export default CompoundInterestCalculator;