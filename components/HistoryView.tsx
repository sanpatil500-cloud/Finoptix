import React from 'react';
import { HistoryEntry } from '../types';
import { formatCurrency, formatNumber } from '../utils/calculations';

interface HistoryViewProps {
  history: HistoryEntry[];
  onDelete: (id: number) => void;
}

const HistoryView: React.FC<HistoryViewProps> = ({ history, onDelete }) => {
  const formatValue = (key: string, value: number | string) => {
    if (typeof value !== 'number') return value;
    if (key.toLowerCase().includes('rate') || key.toLowerCase().includes('%')) {
        return `${value}%`;
    }
    if (key.toLowerCase().includes('age') || key.toLowerCase().includes('years') || key.toLowerCase().includes('period')) {
        return `${value} yrs`;
    }
    return formatCurrency(value);
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-20 bg-background-secondary rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-text-primary">No Saved Calculations</h2>
        <p className="text-text-secondary mt-2">Your saved calculations will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-text-primary">Calculation History</h2>
      {history.map((entry) => (
        <div key={entry.id} className="bg-background-secondary p-6 rounded-lg shadow-lg relative border-l-4 border-brand-primary">
          <button
            onClick={() => onDelete(entry.id)}
            className="absolute top-4 right-4 text-text-secondary hover:text-red-500 transition-colors rounded-full p-1 hover:bg-red-500/10"
            aria-label="Delete calculation"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="pb-2 mb-4">
            <h3 className="text-xl font-bold text-brand-primary">{entry.type}</h3>
            <p className="text-xs text-text-secondary">{entry.timestamp.toLocaleString()}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            <div>
              <h4 className="font-semibold text-text-secondary mb-2 border-b border-card-border pb-1">Inputs</h4>
              <dl className="space-y-1 text-sm">
                {Object.entries(entry.inputs).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <dt>{key}:</dt>
                    <dd className="font-medium text-text-primary">{formatValue(key, value as string | number)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h4 className="font-semibold text-text-secondary mb-2 border-b border-card-border pb-1">Results</h4>
              <dl className="space-y-1 text-sm">
                {Object.entries(entry.results).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <dt>{key}:</dt>
                    <dd className="font-bold text-accent">{formatValue(key, value as string | number)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryView;