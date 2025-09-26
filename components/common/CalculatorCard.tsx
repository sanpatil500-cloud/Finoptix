import React from 'react';

interface CalculatorCardProps {
  children: React.ReactNode;
}

const CalculatorCard: React.FC<CalculatorCardProps> = ({ children }) => {
  return (
    <div className="bg-background-secondary rounded-xl shadow-xl dark:shadow-2xl dark:shadow-slate-900/50 overflow-hidden border border-card-border p-6 md:p-8">
      {children}
    </div>
  );
};

export default CalculatorCard;