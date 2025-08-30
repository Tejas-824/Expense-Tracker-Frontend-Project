import { useState, useContext } from "react";
import { TextField, Grid, Button, FormControl, InputLabel, Select, MenuItem, Box } from "@mui/material";
import { ExpenseTrackerContext } from "../../../Context/Context";
import { v4 as uuidv4 } from "uuid";
import formatDate from "../../../Utils/formatDate";
import { incomeCategories, expenseCategories } from "../../../Constants/Categories";
import CustomizedSnackbar from "../../../Snackbar/Snackbar";
import { buttonStyles } from "./styles";

const initialState = { amount: "", category: "", type: "Income", date: formatDate(new Date()) };

const Form = () => {
  const [formData, setFormData] = useState(initialState);
  const { addTransaction } = useContext(ExpenseTrackerContext);
  const [open, setOpen] = useState(false);

  const createTransaction = () => {
    if (isNaN(formData.amount) || !formData.date.includes("-")) return;
    addTransaction({ ...formData, amount: Number(formData.amount), id: uuidv4() });
    setOpen(true);
    setFormData(initialState);
  };

  const selectedCategories = formData.type === "Income" ? incomeCategories : expenseCategories;

  return (
    <Box sx={{ p: 2, borderRadius: 2, boxShadow: 2, maxWidth: 400, margin: "auto", width: "100%" }}>
      <CustomizedSnackbar open={open} setOpen={setOpen} />

      <Grid container spacing={2} sx={{ display: "grid",  gridTemplateColumns: {
      xs: "1fr",   
      sm: "repeat(2, 1fr)",
    },
    gap: 1,
  }}>

        <FormControl fullWidth size="small">
          <InputLabel>Type</InputLabel>
          <Select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
            <MenuItem value="Income">Income</MenuItem>
            <MenuItem value="Expense">Expense</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth size="small">
          <InputLabel>Category</InputLabel>
          <Select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })}>
            {selectedCategories.map((c) => (
              <MenuItem key={c.type} value={c.type}>{c.type}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          type="number"
          label="Amount"
          fullWidth
          size="small"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
        />

        <TextField
          type="date"
          fullWidth
          size="small"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: formatDate(e.target.value) })}
        />
        <Box sx={{ gridColumn: "1 / -1", display: "flex", justifyContent: "center" }}>
          <Button
            sx={{ ...buttonStyles, minWidth: 120 }}
            variant="contained"
            onClick={createTransaction}
          >
            Add
          </Button>
        </Box>
      </Grid>
    </Box>
  );
};

export default Form;
