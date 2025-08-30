const incomeColors = [
  "#0F3D2D", "#127A5C", "#14A76C", "#1ED760", "#23E673", 
  "#28F489", "#2DFBA0", "#33FFB6", "#66FFC7"
];

const expenseColors = [
  "#8B0000", "#A30000", "#C10000", "#D90429", "#E63946",
  "#F2525C", "#FF6B6B", "#FF7F7F", "#FF9999", "#FFB6B6",
  "#FFC0CB"
];


export const incomeCategories = [
  { type: 'Salary', amount: 0, color: incomeColors[0] },
  { type: 'Freelancing', amount: 0, color: incomeColors[1] },
  { type: 'Investments', amount: 0, color: incomeColors[2] },
  { type: 'Fixed Deposits', amount: 0, color: incomeColors[3] },
  { type: 'Stock Market', amount: 0, color: incomeColors[4] },
  { type: 'Mutual Funds', amount: 0, color: incomeColors[5] },
  { type: 'Rent from Property', amount: 0, color: incomeColors[6] },
  { type: 'Side Business', amount: 0, color: incomeColors[7] },
  { type: 'Gifts & Bonuses', amount: 0, color: incomeColors[8] },
];

export const expenseCategories = [
  { type: 'Electricity Bill', amount: 0, color: expenseColors[0] },
  { type: 'Groceries', amount: 0, color: expenseColors[1] },
  { type: 'Transport (Auto, Bus, Train)', amount: 0, color: expenseColors[2] },
  { type: 'Mobile Recharge', amount: 0, color: expenseColors[3] },
  { type: 'Eating Out', amount: 0, color: expenseColors[4] },
  { type: 'Shopping (Clothes, Gadgets)', amount: 0, color: expenseColors[5] },
  { type: 'House Rent', amount: 0, color: expenseColors[6] },
  { type: 'Entertainment (Movies, OTT)', amount: 0, color: expenseColors[7] },
  { type: 'Internet & DTH', amount: 0, color: expenseColors[8] },
  { type: 'Health & Medicines', amount: 0, color: expenseColors[9] },
  { type: 'Festivals & Puja', amount: 0, color: expenseColors[10] },
];

export const resetCategories = () => {
  incomeCategories.forEach((c) => (c.amount = 0));
  expenseCategories.forEach((c) => (c.amount = 0));
};
