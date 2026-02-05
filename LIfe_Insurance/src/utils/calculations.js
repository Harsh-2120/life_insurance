export const calculatePremium = (age, coverage, term) => {
    // Simple dummy calculation logic
    const baseRate = 0.01; // 1%
    const ageFactor = age * 0.0005;
    const termFactor = term * 0.0002;

    const annualPremium = coverage * (baseRate + ageFactor - termFactor);
    return Math.max(annualPremium, 500); // Minimum premium 500
};

export const calculateChildEducation = (currentCost, yearsToUni, inflationRate = 6) => {
    // Future Value = Present Value * (1 + r)^n
    const rate = inflationRate / 100;
    const futureCost = currentCost * Math.pow(1 + rate, yearsToUni);
    return Math.round(futureCost);
};

export const calculateRetirementCorpus = (currentExpenses, yearsToRetire, lifeExpectancy, inflationRate = 6, returnRate = 8) => {
    const inflation = inflationRate / 100;
    const returns = returnRate / 100;

    // Expenses at start of retirement
    const expensesAtRetirement = currentExpenses * 12 * Math.pow(1 + inflation, yearsToRetire);

    // Simple corpus estimation (approximate annuity factor)
    const retirementYears = lifeExpectancy - (yearsToRetire + 25); // assuming current age 25
    const realRate = (1 + returns) / (1 + inflation) - 1;

    const corpus = expensesAtRetirement * ((1 - Math.pow(1 + realRate, -retirementYears)) / realRate);
    return Math.round(corpus);
};
