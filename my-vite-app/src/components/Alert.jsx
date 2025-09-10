
import React from 'react';
import { CryptoState } from '../CryptoContext';
import { Snackbar } from '@mui/material';
import Alert from '@mui/material/Alert';

const AlertComponent = () => {
  const { alert, setAlert } = CryptoState(); // Destructuring the alert state

  // Check if alert is undefined or null
  if (!alert) {
    return null;  // Exit early if alert is undefined
  }

  // Close handler
  const handleClose = (event, reason) => {
    if (reason === 'clickaway') {
      return;
    }
    setAlert({ open: false, message: "", type: "success" }); // Reset alert state after closing
  };

  return (
    <Snackbar
      open={alert.open}  // Snackbar visibility based on alert state
      autoHideDuration={3000}  // Automatically hide the alert after 3 seconds
      onClose={handleClose}  // Close action handler
    >
      <Alert
        onClose={handleClose}  // Close action for alert
        elevation={10}  // Optional, gives shadow effect
        variant="filled"  // Alert style (you can also use 'outlined' or 'standard')
        severity={alert.type}  // Severity type (e.g., 'error', 'success', 'info', 'warning')
      >
        {alert.message}  // Display the alert message
      </Alert>
    </Snackbar>
  );
};

export default AlertComponent;
