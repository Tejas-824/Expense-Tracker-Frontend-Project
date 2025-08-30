import { CardHeader, CardContent } from "@mui/material";
import { CurrencyRupee } from "@mui/icons-material"; 
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import useTransactions from "../../useTransactions";
import StyledCard from "./styles.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Details = ({ title }) => {
  const { total, chartData } = useTransactions(title);

  return (
    <StyledCard className={title.toLowerCase()} sx={{ borderRadius: 3, boxShadow: 3, padding: 2 }}>
      <CardHeader title={title} />
      <CardContent>
        <h3>
          Total: <CurrencyRupee sx={{ fontSize: "1rem", verticalAlign: "middle" }} />
          {total}
        </h3>
        {chartData?.datasets?.length > 0 ? (
          <Doughnut data={chartData} />
        ) : (
          <p>No data available</p>
        )}
      </CardContent>
    </StyledCard>
  );
};

export default Details;
