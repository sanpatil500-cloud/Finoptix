
export const calculateSip = (monthlyInvestment: number, annualRate: number, years: number) => {
  const months = years * 12;
  if (months === 0) return { totalValue: 0, investedAmount: 0, estimatedReturns: 0 };
  
  const investedAmount = monthlyInvestment * months;

  if (annualRate === 0) {
    return {
      totalValue: investedAmount,
      investedAmount,
      estimatedReturns: 0,
    };
  }
  
  // This formula matches the calculation from the user's reference image precisely.
  // It uses an effective monthly interest rate derived from the annual rate,
  // and calculates the future value based on an annuity due (investments at the start of the month).

  // 1. Convert annual rate to effective monthly rate.
  const effectiveMonthlyRate = Math.pow(1 + annualRate / 100, 1 / 12) - 1;
  
  // 2. Calculate Future Value using the formula for an annuity due.
  // FV = P * [((1+i)^n - 1) / i] * (1+i)
  const totalValue = monthlyInvestment * 
    ((Math.pow(1 + effectiveMonthlyRate, months) - 1) / effectiveMonthlyRate) * 
    (1 + effectiveMonthlyRate);

  const estimatedReturns = totalValue - investedAmount;
  
  return {
    totalValue: Math.round(totalValue),
    investedAmount,
    estimatedReturns: Math.round(estimatedReturns),
  };
};

export const calculateLumpSum = (principal: number, annualRate: number, years: number) => {
  if (years === 0) {
    return {
      totalValue: principal,
      investedAmount: principal,
      estimatedReturns: 0,
    };
  }

  // Assuming annual compounding for lumpsum calculation
  const totalValue = principal * Math.pow(1 + annualRate / 100, years);
  const estimatedReturns = totalValue - principal;

  return {
    totalValue: Math.round(totalValue),
    investedAmount: principal,
    estimatedReturns: Math.round(estimatedReturns),
  };
};


export const calculateInflation = (initialAmount: number, inflationRate: number, years: number) => {
    const futureValue = initialAmount * Math.pow(1 + inflationRate / 100, years);
    const purchasingPower = initialAmount / Math.pow(1 + inflationRate / 100, years);
    return { futureValue: Math.round(futureValue), purchasingPower: Math.round(purchasingPower) };
};

export const calculateCompoundInterest = (principal: number, annualRate: number, compoundsPerYear: number, years: number) => {
    const ratePerPeriod = annualRate / 100 / compoundsPerYear;
    const numberOfPeriods = compoundsPerYear * years;
    const totalAmount = principal * Math.pow(1 + ratePerPeriod, numberOfPeriods);
    const totalInterest = totalAmount - principal;
    return { totalAmount: Math.round(totalAmount), totalInterest: Math.round(totalInterest) };
};

export const calculateLoanEmi = (principal: number, annualRate: number, years: number) => {
    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;
    if (monthlyRate === 0 || months === 0) return { monthlyEmi: principal / (months || 1), totalPayment: principal, totalInterest: 0 };

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return { monthlyEmi: Math.round(emi), totalPayment: Math.round(totalPayment), totalInterest: Math.round(totalInterest) };
};


export const calculateRetirement = (
    currentAge: number, 
    retirementAge: number, 
    monthlyExpenses: number, 
    inflationRate: number, 
    preRetirementReturn: number, 
    postRetirementReturn: number
) => {
    if (retirementAge <= currentAge) return { corpusNeeded: 0, monthlySip: 0 };
    
    const yearsToRetirement = retirementAge - currentAge;

    // 1. Future value of monthly expenses at retirement
    const futureMonthlyExpense = monthlyExpenses * Math.pow(1 + inflationRate / 100, yearsToRetirement);

    // 2. Corpus needed at retirement
    const lifeExpectancy = 85;
    const yearsInRetirement = lifeExpectancy - retirementAge > 0 ? lifeExpectancy - retirementAge : 20;
    
    const r = postRetirementReturn / 100;
    const g = inflationRate / 100;
    const annualExpenseAtRetirement = futureMonthlyExpense * 12;
    let corpusNeeded;

    if (r <= g) {
        corpusNeeded = annualExpenseAtRetirement * yearsInRetirement;
    } else {
        corpusNeeded = (annualExpenseAtRetirement / (r - g)) * (1 - Math.pow((1 + g) / (1 + r), yearsInRetirement));
    }


    // 3. Monthly SIP needed to reach the corpus
    const monthlyPreRetirementReturn = preRetirementReturn / 12 / 100;
    const totalMonthsToInvest = yearsToRetirement * 12;
    
    if (totalMonthsToInvest === 0) return { corpusNeeded: Math.round(corpusNeeded), monthlySip: 0 };
    
    const monthlySip = corpusNeeded * monthlyPreRetirementReturn / (Math.pow(1 + monthlyPreRetirementReturn, totalMonthsToInvest) - 1);
    
    return { corpusNeeded: isNaN(corpusNeeded) ? 0 : Math.round(corpusNeeded), monthlySip: isNaN(monthlySip) ? 0 : Math.round(monthlySip) };
};

export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0, // Changed to 0 to match screenshot
    minimumFractionDigits: 0,
  }).format(value);
};

export const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(value);
};
