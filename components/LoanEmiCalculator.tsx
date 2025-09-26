import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from 'recharts';
import { CalculatorType } from '../types';
import { calculateLoanEmi, formatCurrency } from '../utils/calculations';
import CalculatorCard from './common/CalculatorCard';
import InputSlider from './common/InputSlider';
import { LoanEmiIcon } from './common/Icons';

interface LoanEmiCalculatorProps {
  onSave: (data: any) => void;
}

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="p-3 bg-background-secondary shadow-lg rounded-lg border border-card-border">
                <p className="text-sm text-text-primary font-semibold">{`${payload[0].name}`}</p>
                <p className="text-sm text-brand-primary">{`${formatCurrency(payload[0].value)}`}</p>
            </div>
        );
    }
    return null;
};

const LoanEmiCalculator: React.FC<LoanEmiCalculatorProps> = ({ onSave }) => {
  const [principal, setPrincipal] = useState(500000);
  const [annualRate, setAnnualRate] = useState(8.5);
  const [years, setYears] = useState(5);

  const { monthlyEmi, totalPayment, totalInterest } = useMemo(
    () => calculateLoanEmi(principal, annualRate, years),
    [principal, annualRate, years]
  );
  
  const handleSaveClick = () => {
    onSave({
      type: CalculatorType.LoanEMI,
      inputs: {
        'Loan Amount': principal,
        'Interest Rate (%)': annualRate,
        'Loan Tenure (Years)': years,
      },
      results: {
        'Monthly EMI': monthlyEmi,
        'Total Interest': totalInterest,
        'Total Payment': totalPayment,
      }
    });
  };

  const pieData = [
    { name: 'Principal Amount', value: principal },
    { name: 'Total Interest', value: totalInterest > 0 ? totalInterest : 0 },
  ];
  const COLORS = ['#14b8a6', '#f43f5e'];

  return (
    <CalculatorCard>
      <div className="flex items-center gap-4 mb-6">
        <div className="text-brand-primary"><LoanEmiIcon className="w-8 h-8"/></div>
        <h2 className="text-2xl font-bold text-text-primary">Loan EMI Calculator</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="space-y-6 md:col-span-3">
          <InputSlider
            label="Loan Amount (₹)"
            value={principal}
            onChange={setPrincipal}
            min={10000}
            max={10000000}
            step={10000}
            tooltipText="The total amount of the loan."
          />
          <InputSlider
            label="Annual Interest Rate (%)"
            value={annualRate}
            onChange={setAnnualRate}
            min={1}
            max={20}
            step={0.1}
            unit="%"
            tooltipText="The annual interest rate for the loan."
          />
          <InputSlider
            label="Loan Tenure (Years)"
            value={years}
            onChange={setYears}
            min={1}
            max={30}
            step={1}
            unit="Yrs"
            tooltipText="The duration of the loan in years."
          />
          <button
            onClick={handleSaveClick}
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Save Calculation
          </button>
        </div>
        
        <div className="space-y-4 bg-background-primary p-6 rounded-lg md:col-span-2">
            <div className="text-center mb-4">
                <p className="text-text-secondary">Monthly EMI</p>
                <p className="text-4xl font-bold text-brand-primary">{formatCurrency(monthlyEmi)}</p>
            </div>
            <dl className="space-y-2 pt-2">
                <div className="flex justify-between items-center py-2 border-t border-card-border">
                    <dt className="text-text-secondary">Total Interest Payable</dt>
                    <dd className="font-bold text-lg text-red-500">{formatCurrency(totalInterest)}</dd>
                </div>
                <div className="flex justify-between items-center py-2">
                    <dt className="text-text-secondary">Total Payment</dt>
                    <dd className="font-bold text-lg text-text-primary">{formatCurrency(totalPayment)}</dd>
                </div>
            </dl>
            <div className="h-64 mt-4 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            fill="#8884d8"
                            dataKey="value"
                            cornerRadius={8}
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <RechartsTooltip content={<CustomTooltip />} />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '1rem' }}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
      </div>
    </CalculatorCard>
  );
};

export default LoanEmiCalculator;