import { useReducer, createContext, useEffect, useState } from "react";
import contextReducer from "./ContextReducer";

const getInitialTransactions = () => {
  const savedTransactions = JSON.parse(localStorage.getItem("transactions"));
  return savedTransactions && savedTransactions.length > 0
    ? savedTransactions
    : [{ amount: 500, category: "Savings", type: "Income", date: "12-04-2025", id: "1" }];
};

const initialState = {
  transactions: getInitialTransactions(),
};

export const ExpenseTrackerContext = createContext({});

export const Provider = ({ children }) => {
  const [transactions, dispatch] = useReducer(contextReducer, initialState.transactions);
  const [lastTransactionType, setLastTransactionType] = useState(null);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const deleteTransaction = (id) => dispatch({ type: "DELETE_TRANSACTION", payload: id });

  const addTransaction = (transaction) => {
    dispatch({ type: "ADD_TRANSACTION", payload: transaction });
    setLastTransactionType(transaction.type);
  };

  const balance = transactions.reduce(
    (acc, curr) => (curr.type === "Expense" ? acc - curr.amount : acc + curr.amount),
    0
  );

  return (
    <ExpenseTrackerContext.Provider
      value={{
        transactions,
        deleteTransaction,
        addTransaction,
        balance,
        lastTransactionType, 
      }}
    >
      {children}
    </ExpenseTrackerContext.Provider>
  );
};
