import { styled } from "@mui/material/styles";
import { Card } from "@mui/material";

const StyledCard = styled(Card)({
  "&.income": {
    borderBottom: "10px solid rgba(0, 255, 0, 0.5)",
  },
  "&.expense": {
    borderBottom: "10px solid rgba(255, 0, 0, 0.5)",
  },
});

export default StyledCard;
