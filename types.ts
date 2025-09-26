
export enum CalculatorType {
  SIP = 'SIP Calculator',
  Inflation = 'Inflation Calculator',
  CompoundInterest = 'Compound Interest Calculator',
  LoanEMI = 'Loan EMI Calculator',
  Retirement = 'Retirement Calculator',
}

export interface HistoryEntry {
  id: number;
  type: CalculatorType;
  inputs: Record<string, number | string>;
  results: Record<string, number | string>;
  timestamp: Date;
}
