import { useContext, useEffect } from "react";
import { ExpenseTrackerContext } from "./Context/Context";
import { incomeCategories, expenseCategories, resetCategories } from "./Constants/Categories";

const useTransactions = (title) => {
  const { transactions } = useContext(ExpenseTrackerContext);

  useEffect(() => {
    resetCategories();
  }, [transactions]); 

  const transactionsPerType = transactions.filter((t) => t.type === title);
  const total = transactionsPerType.reduce((acc, currVal) => acc + currVal.amount, 0);
  const categories = title === "Income" ? incomeCategories : expenseCategories;

  transactionsPerType.forEach((t) => {
    const category = categories.find((c) => c.type === t.category);
    if (category) category.amount += t.amount;
  });

  const filteredCategories = categories.filter((c) => c.amount > 0);

  const chartData = filteredCategories.length > 0
    ? {
        labels: filteredCategories.map((c) => c.type),
        datasets: [
          {
            data: filteredCategories.map((c) => c.amount),
            backgroundColor: filteredCategories.map((c) => c.color),
          },
        ],
      }
    : null; 

  return { total, chartData };
};

export default useTransactions;
