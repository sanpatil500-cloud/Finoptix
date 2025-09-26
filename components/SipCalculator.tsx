import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from 'recharts';
import { CalculatorType } from '../types';
import { calculateSip, calculateLumpSum, formatCurrency } from '../utils/calculations';
import CalculatorCard from './common/CalculatorCard';
import InputSlider from './common/InputSlider';
import { SipIcon } from './common/Icons';

interface SipCalculatorProps {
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

const SipCalculator: React.FC<SipCalculatorProps> = ({ onSave }) => {
  const [mode, setMode] = useState<'SIP' | 'Lumpsum'>('SIP');
  
  // SIP state
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  // Lumpsum state
  const [lumpSumAmount, setLumpSumAmount] = useState(100000);

  // Shared state
  const [annualRate, setAnnualRate] = useState(10);
  const [years, setYears] = useState(10);

  const { totalValue, investedAmount, estimatedReturns } = useMemo(() => {
    if (mode === 'SIP') {
      return calculateSip(monthlyInvestment, annualRate, years);
    }
    return calculateLumpSum(lumpSumAmount, annualRate, years);
  }, [mode, monthlyInvestment, lumpSumAmount, annualRate, years]);

  const chartData = [
    { name: 'Invested Amount', value: investedAmount },
    { name: 'Est. Returns', value: estimatedReturns > 0 ? estimatedReturns : 0 },
  ];
  const COLORS = ['#14b8a6', '#34d399'];

  const handleSaveClick = () => {
    onSave({
      type: mode === 'SIP' ? CalculatorType.SIP : 'Lumpsum Investment',
      inputs: mode === 'SIP' ? {
        'Mode': 'SIP',
        'Monthly Investment': monthlyInvestment,
        'Expected Return (%)': annualRate,
        'Investment Period (Years)': years,
      } : {
        'Mode': 'Lumpsum',
        'Lumpsum Investment': lumpSumAmount,
        'Expected Return (%)': annualRate,
        'Investment Period (Years)': years,
      },
      results: {
        'Total Value': totalValue,
        'Invested Amount': investedAmount,
        'Estimated Returns': estimatedReturns,
      }
    });
  };

  const activeTabClass = 'px-6 py-2 text-lg font-semibold text-brand-primary border-b-2 border-brand-primary transition-colors';
  const inactiveTabClass = 'px-6 py-2 text-lg font-semibold text-text-secondary hover:text-text-primary transition-colors';

  return (
    <CalculatorCard>
      <div className="flex items-center gap-4">
        <div className="text-brand-primary"><SipIcon className="w-8 h-8"/></div>
        <h2 className="text-2xl font-bold text-text-primary">Investment Calculator</h2>
      </div>
       <div className="flex border-b border-card-border mt-4 mb-6">
        <button onClick={() => setMode('SIP')} className={mode === 'SIP' ? activeTabClass : inactiveTabClass}>
          SIP
        </button>
        <button onClick={() => setMode('Lumpsum')} className={mode === 'Lumpsum' ? activeTabClass : inactiveTabClass}>
          Lumpsum
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="space-y-6 md:col-span-3">
          {mode === 'SIP' ? (
            <InputSlider
              label="Monthly Investment (₹)"
              value={monthlyInvestment}
              onChange={setMonthlyInvestment}
              min={500}
              max={100000}
              step={500}
              tooltipText="The amount you plan to invest every month."
            />
          ) : (
             <InputSlider
              label="Lumpsum Investment (₹)"
              value={lumpSumAmount}
              onChange={setLumpSumAmount}
              min={10000}
              max={10000000}
              step={10000}
              tooltipText="The total one-time amount you plan to invest."
            />
          )}
          <InputSlider
            label="Expected Annual Return (%)"
            value={annualRate}
            onChange={setAnnualRate}
            min={1}
            max={30}
            step={0.5}
            unit="%"
            tooltipText="The expected annual return on your investment."
          />
          <InputSlider
            label="Investment Period (Years)"
            value={years}
            onChange={setYears}
            min={1}
            max={40}
            step={1}
            unit="Yrs"
            tooltipText="The duration for which you plan to invest."
          />
          <button
            onClick={handleSaveClick}
            className="w-full bg-brand-primary hover:bg-brand-secondary text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
          >
            Save Calculation
          </button>
        </div>
        
        <div className="space-y-4 bg-background-primary p-6 rounded-lg md:col-span-2">
            <h3 className="text-xl font-semibold text-center text-text-primary mb-4">Investment Projection</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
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
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <RechartsTooltip content={<CustomTooltip />} />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '1rem' }} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
             <dl className="space-y-2 pt-4">
                <div className="flex justify-between items-center py-2 border-t border-card-border">
                    <dt className="text-text-secondary">Invested Amount</dt>
                    <dd className="font-bold text-lg text-text-primary">{formatCurrency(investedAmount)}</dd>
                </div>
                <div className="flex justify-between items-center py-2">
                    <dt className="text-text-secondary">Estimated Returns</dt>
                    <dd className="font-bold text-lg text-accent">{formatCurrency(estimatedReturns)}</dd>
                </div>
                <div className="flex justify-between items-center py-2 border-t-2 border-card-border mt-2">
                    <dt className="text-text-secondary font-semibold">Total Value</dt>
                    <dd className="font-bold text-2xl text-brand-primary">{formatCurrency(totalValue)}</dd>
                </div>
            </dl>
        </div>
      </div>
    </CalculatorCard>
  );
};

export default SipCalculator;