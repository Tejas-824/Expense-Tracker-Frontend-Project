import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import useStyles from "./styles"; 

const CustomizedSnackbar = ({ open, setOpen }) => {
  const classes = useStyles(); 
  const handleClose = (_, reason) => {
    if (reason === "clickaway") return;
    setOpen(false);
  };

  return (
    <Snackbar
      className={classes.root}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
    >
      <Alert onClose={handleClose} severity="success" elevation={6} variant="filled">
        Transaction Successfully Created.
      </Alert>
    </Snackbar>
  );
};

export default CustomizedSnackbar;
