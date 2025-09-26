import React, { useState, useMemo } from 'react';
import { CalculatorType } from '../types';
import { calculateRetirement, formatCurrency } from '../utils/calculations';
import CalculatorCard from './common/CalculatorCard';
import InputSlider from './common/InputSlider';
import { RetirementIcon } from './common/Icons';

interface RetirementCalculatorProps {
  onSave: (data: any) => void;
}

const RetirementCalculator: React.FC<RetirementCalculatorProps> = ({ onSave }) => {
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [monthlyExpenses, setMonthlyExpenses] = useState(50000);
  const [inflationRate, setInflationRate] = useState(6);
  const [preRetirementReturn, setPreRetirementReturn] = useState(12);
  const [postRetirementReturn, setPostRetirementReturn] = useState(8);

  const { corpusNeeded, monthlySip } = useMemo(
    () => calculateRetirement(currentAge, retirementAge, monthlyExpenses, inflationRate, preRetirementReturn, postRetirementReturn),
    [currentAge, retirementAge, monthlyExpenses, inflationRate, preRetirementReturn, postRetirementReturn]
  );
  
  const handleSaveClick = () => {
    onSave({
      type: CalculatorType.Retirement,
      inputs: {
        'Current Age': currentAge,
        'Retirement Age': retirementAge,
        'Monthly Expenses': monthlyExpenses,
        'Inflation Rate (%)': preRetirementReturn,
        'Post-Retirement Return (%)': postRetirementReturn,
      },
      results: {
        'Retirement Corpus Needed': corpusNeeded,
        'Monthly SIP Required': monthlySip,
      }
    });
  };

  return (
    <CalculatorCard>
      <div className="flex items-center gap-4 mb-6">
        <div className="text-brand-primary"><RetirementIcon className="w-8 h-8"/></div>
        <h2 className="text-2xl font-bold text-text-primary">Retirement Calculator</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <InputSlider
            label="Current Age"
            value={currentAge}
            onChange={setCurrentAge}
            min={18}
            max={60}
            step={1}
            unit="Yrs"
            tooltipText="Your current age."
          />
          <InputSlider
            label="Retirement Age"
            value={retirementAge}
            onChange={setRetirementAge}
            min={40}
            max={70}
            step={1}
            unit="Yrs"
            tooltipText="The age at which you plan to retire."
          />
          <InputSlider
            label="Current Monthly Expenses (₹)"
            value={monthlyExpenses}
            onChange={setMonthlyExpenses}
            min={10000}
            max={500000}
            step={1000}
            tooltipText="Your current monthly spending."
          />
          <InputSlider
            label="Expected Inflation Rate (%)"
            value={inflationRate}
            onChange={setInflationRate}
            min={1}
            max={15}
            step={0.5}
            unit="%"
            tooltipText="Average long-term inflation rate."
          />
          <InputSlider
            label="Expected Pre-Retirement Return (%)"
            value={preRetirementReturn}
            onChange={setPreRetirementReturn}
            min={1}
            max={25}
            step={0.5}
            unit="%"
            tooltipText="Expected returns on your investments before retirement."
          />
          <InputSlider
            label="Expected Post-Retirement Return (%)"
            value={postRetirementReturn}
            onChange={setPostRetirementReturn}
            min={1}
            max={15}
            step={0.5}
            unit="%"
            tooltipText="Expected returns on your investments after retirement."
          />
          <button
            onClick={handleSaveClick}
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Save Calculation
          </button>
        </div>
        
        <div className="space-y-6 bg-background-primary p-6 rounded-lg flex flex-col justify-center items-center text-center">
            <div className="mb-8">
                <p className="text-text-secondary text-lg">You will need a retirement corpus of</p>
                <p className="text-4xl font-bold text-brand-primary my-2">{formatCurrency(corpusNeeded)}</p>
                <p className="text-text-secondary">at age {retirementAge}.</p>
            </div>
            <div>
                <p className="text-text-secondary text-lg">To achieve this goal, you need to start a monthly SIP of</p>
                <p className="text-4xl font-bold text-accent my-2">{formatCurrency(monthlySip)}</p>
            </div>
        </div>
      </div>
    </CalculatorCard>
  );
};

export default RetirementCalculator;