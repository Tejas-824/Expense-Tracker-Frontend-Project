import React, { useRef, useContext } from "react";
import Details from "./Components/Details/Details";
import Main from "./Components/Main/Main";
import { StyledGrid } from "./styles";
import { ExpenseTrackerContext } from "./Context/Context";

const App = () => {
  const main = useRef(null);
  const incomeRef = useRef(null);
  const expenseRef = useRef(null);
  const { lastTransactionType } = useContext(ExpenseTrackerContext);

  React.useEffect(() => {
    if (window.innerWidth <= 600) {
      if (lastTransactionType === "Income" && incomeRef.current) {
        incomeRef.current.scrollIntoView({ behavior: "smooth" });
      } else if (lastTransactionType === "Expense" && expenseRef.current) {
        expenseRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [lastTransactionType]);

  return (
    <div>
      <StyledGrid container spacing={2} alignItems="center" justifyContent="center">
        
        <StyledGrid item xs={12} sm={3} ref={main} className="main" sx={{ order: { xs: 1, sm: 2 } }}>
          <Main />
        </StyledGrid>

        <StyledGrid item xs={12} sm={4} ref={incomeRef} className="mobile" sx={{ order: { xs: 2, sm: 1 } }}>
          <Details title="Income" />
        </StyledGrid>

        <StyledGrid item xs={12} sm={4} className="desktop">
          <Details title="Income" />
        </StyledGrid>

        <StyledGrid item xs={12} sm={4} ref={expenseRef} className="last" sx={{ order: { xs: 3, sm: 3 } }}>
          <Details title="Expense" />
        </StyledGrid>
      
      </StyledGrid>
    </div>
  );
};

export default App;
