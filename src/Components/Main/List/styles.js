import { styled } from "@mui/material/styles";
import { red, green } from "@mui/material/colors";
import { Avatar } from "@mui/material";

export const AvatarIncome = styled(Avatar)({
  color: "#fff",
  backgroundColor: green[500],
});

export const AvatarExpense = styled(Avatar)({
  color: "#fff",
  backgroundColor: red[500],
});

export const StyledList = styled("div")(({ theme }) => ({
  maxHeight: "150px",
  overflowY: "auto",
  width: "100%",
  boxSizing: "border-box",
  scrollbarGutter: "stable",
  WebkitOverflowScrolling: "touch", 

  "&::-webkit-scrollbar": {
    width: "6px",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: "#1976d2",
    borderRadius: "4px",
  },
  "&::-webkit-scrollbar-track": {
    backgroundColor: "#f0f0f0",
  },

  [theme.breakpoints.down("sm")]: {
    paddingRight: "8px", 
  },

  [theme.breakpoints.up("sm")]: {
    paddingRight: "72px", 
  },
}));
