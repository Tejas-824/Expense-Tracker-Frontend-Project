import { useContext } from "react";
import { List as MUIList, ListItem, ListItemAvatar, ListItemText, IconButton, Slide } from "@mui/material";
import { Delete, CurrencyRupee } from "@mui/icons-material";  
import { ExpenseTrackerContext } from "../../../Context/Context";
import { AvatarIncome, AvatarExpense, StyledList } from "./styles";

const List = () => {
  const { deleteTransaction, transactions } = useContext(ExpenseTrackerContext);

  return (
    <StyledList>
      <MUIList dense={false}>
        {transactions.map((transaction) => (
          <Slide direction="down" in mountOnEnter unmountOnExit key={transaction.id}>
            <ListItem
              secondaryAction={
                <IconButton edge="end" aria-label="delete" onClick={() => deleteTransaction(transaction.id)}>
                  <Delete />
                </IconButton>
              }
            >
              <ListItemAvatar>
                {transaction.type === "Income" ? (
                  <AvatarIncome>
                    <CurrencyRupee />
                  </AvatarIncome>
                ) : (
                  <AvatarExpense>
                    <CurrencyRupee />
                  </AvatarExpense>
                )}
              </ListItemAvatar>
              <ListItemText
                primary={transaction.category}
                secondary={
                  <>
                    <CurrencyRupee sx={{ fontSize: "1rem", verticalAlign: "middle" }} />
                    {transaction.amount} - {transaction.date}
                  </>
                }
              />
            </ListItem>
          </Slide>
        ))}
      </MUIList>
    </StyledList>
  );
};

export default List;
