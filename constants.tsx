
import React from 'react';
import { CalculatorType } from './types';
import { SipIcon, InflationIcon, CompoundInterestIcon, LoanEmiIcon, RetirementIcon } from './components/common/Icons';

export const CALCULATORS = [
  { id: CalculatorType.SIP, name: 'SIP', icon: <SipIcon className="w-5 h-5" /> },
  { id: CalculatorType.Inflation, name: 'Inflation', icon: <InflationIcon className="w-5 h-5" /> },
  { id: CalculatorType.CompoundInterest, name: 'Compound Interest', icon: <CompoundInterestIcon className="w-5 h-5" /> },
  { id: CalculatorType.LoanEMI, name: 'Loan EMI', icon: <LoanEmiIcon className="w-5 h-5" /> },
  { id: CalculatorType.Retirement, name: 'Retirement', icon: <RetirementIcon className="w-5 h-5" /> },
];
