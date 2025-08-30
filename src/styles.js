import { styled } from "@mui/material/styles";
import { Grid } from "@mui/material";

export const StyledGrid = styled(Grid)(({ theme }) => ({
  width: "100%", 
  margin: "0 auto", 
  padding: "0 8px",

  "&.desktop": {
    [theme.breakpoints.down("sm")]: {
      display: "none",
    },
    [theme.breakpoints.up("sm")]: {
      display: "block", 
      maxWidth: "400px",  
      margin: "0 auto", 
    },
  },

  "&.mobile": {
    [theme.breakpoints.up("sm")]: {
      display: "none",
    },
  },

  "&.main": {
    [theme.breakpoints.up("sm")]: {
      paddingBottom: "5%", 
      maxWidth: "450px", 
      margin: "0 auto",  
    },
  },

  "&.last": {
    [theme.breakpoints.down("sm")]: {
      marginBottom: theme.spacing(3),
      paddingBottom: "200px",
    },
    [theme.breakpoints.up("sm")]: {
      maxWidth: "400px", 
      margin: "0 auto", 
    },
  },
}));
