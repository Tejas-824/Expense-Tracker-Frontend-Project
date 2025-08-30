import { useContext } from "react";
import {
  CardHeader,
  CardContent,
  Typography,
  Grid,
  Divider,
} from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material";
import { ExpenseTrackerContext } from "../../Context/Context";
import Form from "./Form/Form";
import List from "./List/List";
import { StyledCard } from "./styles";

const Main = () => {
  const { balance } = useContext(ExpenseTrackerContext);

  return (
    <StyledCard>
      <CardHeader
        title="Expense Tracker"
        subheader="Track. Save. Grow."
        sx={{
          textAlign: "center",
          backgroundColor: "#f5f5f5",
          borderRadius: 2,
        }}
        slotProps={{
          title: { sx: { fontWeight: 700 } },
        }}
      />
      <CardContent sx={{ textAlign: "center" }}>
        <Typography
          variant="h5"
          sx={{ fontWeight: "bold", color: "#1976d2" }}
        >
          Total Balance:{" "}
          <CurrencyRupee
            sx={{ fontSize: "1.3rem", verticalAlign: "middle" }}
          />
          {balance}
        </Typography>
        <Divider sx={{ margin: "20px 0", borderColor: "#1976d2" }} />
        <Form />
      </CardContent>
      <CardContent sx={{ marginTop: "20px" }}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <List />
          </Grid>
        </Grid>
      </CardContent>
    </StyledCard>
  );
};

export default Main;
