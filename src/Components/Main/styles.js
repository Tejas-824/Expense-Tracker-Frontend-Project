import { styled } from "@mui/material/styles";
import { Card } from "@mui/material";

export const StyledCard = styled(Card)(({ theme }) => ({
  borderRadius: 10,
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
  padding: theme.spacing(2),
  marginTop: theme.spacing(4),
  transition: "all 0.3s ease-in-out",

  [theme.breakpoints.up("md")]: {
    "&:hover": {
      transform: "scale(1.02)",
    },
  },
  
  [theme.breakpoints.down("sm")]: {
    padding: theme.spacing(1.5),
    marginTop: theme.spacing(2),
  },
}));
