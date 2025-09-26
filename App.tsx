import React, { useState, useCallback, useEffect } from 'react';
import { CalculatorType, HistoryEntry } from './types';
import { CALCULATORS } from './constants';
import SipCalculator from './components/SipCalculator';
import InflationCalculator from './components/InflationCalculator';
import CompoundInterestCalculator from './components/CompoundInterestCalculator';
import LoanEmiCalculator from './components/LoanEmiCalculator';
import RetirementCalculator from './components/RetirementCalculator';
import HistoryView from './components/HistoryView';
import Toast from './components/common/Toast';
import { HistoryIcon, LogoIcon } from './components/common/Icons';
import ThemeToggle from './components/common/ThemeToggle';

const App: React.FC = () => {
  const [activeCalculator, setActiveCalculator] = useState<CalculatorType | 'HISTORY'>(CalculatorType.SIP);
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const savedHistory = localStorage.getItem('finoptix-history');
    return savedHistory ? JSON.parse(savedHistory) : [];
  });
  const [toast, setToast] = useState({ message: '', visible: false });

  useEffect(() => {
    localStorage.setItem('finoptix-history', JSON.stringify(history));
  }, [history]);

  const showToast = (message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast(prev => ({ ...prev, visible: false }));
    }, 3000);
  };
  
  const handleSave = useCallback((entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    setHistory(prevHistory => [
      { ...entry, id: Date.now(), timestamp: new Date() },
      ...prevHistory,
    ]);
    showToast(`${entry.type} calculation saved!`);
  }, []);

  const handleDeleteHistory = useCallback((id: number) => {
    setHistory(prevHistory => prevHistory.filter(entry => entry.id !== id));
    showToast(`Calculation removed from history.`);
  }, []);

  const renderCalculator = () => {
    switch (activeCalculator) {
      case CalculatorType.SIP:
        return <SipCalculator onSave={handleSave} />;
      case CalculatorType.Inflation:
        return <InflationCalculator onSave={handleSave} />;
      case CalculatorType.CompoundInterest:
        return <CompoundInterestCalculator onSave={handleSave} />;
      case CalculatorType.LoanEMI:
        return <LoanEmiCalculator onSave={handleSave} />;
      case CalculatorType.Retirement:
        return <RetirementCalculator onSave={handleSave} />;
      case 'HISTORY':
        return <HistoryView history={history} onDelete={handleDeleteHistory} />;
      default:
        return <SipCalculator onSave={handleSave} />;
    }
  };

  return (
    <div className="min-h-screen font-sans antialiased">
      <Toast message={toast.message} visible={toast.visible} />
      <header className="bg-background-secondary/80 backdrop-blur-sm p-4 sticky top-0 z-20 border-b border-card-border">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <LogoIcon className="w-12 h-12" />
            <h1 className="text-2xl font-bold tracking-tight">Finoptix</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <nav className="bg-background-secondary border-b border-card-border sticky top-[81px] z-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-start space-x-1 overflow-x-auto py-2">
            {CALCULATORS.map(({ id, name, icon }) => (
              <button
                key={id}
                onClick={() => setActiveCalculator(id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 ease-in-out whitespace-nowrap ${
                  activeCalculator === id
                    ? 'bg-brand-primary text-white shadow'
                    : 'text-text-secondary hover:bg-card-bg hover:text-text-primary'
                }`}
              >
                {icon}
                {name}
              </button>
            ))}
            <button
              onClick={() => setActiveCalculator('HISTORY')}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 ease-in-out whitespace-nowrap relative ${
                activeCalculator === 'HISTORY'
                  ? 'bg-brand-primary text-white shadow'
                  : 'text-text-secondary hover:bg-card-bg hover:text-text-primary'
              }`}
            >
              <HistoryIcon className="w-5 h-5" />
              History
              {history.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-medium text-white">
                  {history.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="animate-fade-in-up">
          {renderCalculator()}
        </div>
      </main>

      <footer className="text-center p-4 text-text-secondary text-xs mt-8 border-t border-card-border">
        <p>&copy; {new Date().getFullYear()} Finoptix. All rights reserved.</p>
        <p>Calculations are for estimation purposes only. Consult a financial advisor for professional advice.</p>
      </footer>
    </div>
  );
};

export default App;