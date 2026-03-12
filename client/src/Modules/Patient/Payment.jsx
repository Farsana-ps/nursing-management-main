import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  IconButton,
  Box,
  Divider,
} from '@material-ui/core';
import { ArrowBack, Payment, CreditCard, AttachMoney } from '@material-ui/icons';
import { useNavigate } from 'react-router-dom';
import Cards from 'react-credit-cards-2';
import 'react-credit-cards-2/dist/es/styles-compiled.css';
import valid from 'card-validator';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    minHeight: '70vh',
    padding: theme.spacing(8, 0),
    marginTop: "30px"
  },
  title: {
    marginBottom: theme.spacing(4),
    color: '#3fa8b0',
  },
  paymentOption: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: theme.spacing(4),
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'scale(1.1)',
    },
  },
  icon: {
    marginRight: theme.spacing(2),
    fontSize: '3rem',
    color: '#3fa8b0',
  },
  formControl: {
    minWidth: 200,
    marginBottom: theme.spacing(2),
  },
  payButton: {
    backgroundColor: '#3fa8b0',
    color: '#fff',
    '&:hover': {
      backgroundColor: '#21777d',
    },
  },
  spinner: {
    color: '#3fa8b0',
    marginRight: theme.spacing(1),
  },
  dialogContent: {
    padding: theme.spacing(3),
  },
  scenarioInput: {
    marginBottom: theme.spacing(3),
  },
  paymentSection: {
    marginTop: theme.spacing(3),
  },
  submitButton: {
    background: 'linear-gradient(45deg, #4299e1 30%, #667eea 90%)',
    color: 'white',
    padding: '10px 30px',
    borderRadius: '30px',
    textTransform: 'none',
    fontWeight: '600',
    boxShadow: '0 4px 15px rgba(66, 153, 225, 0.3)',
    '&:hover': {
      background: 'linear-gradient(45deg, #3182ce 30%, #5a67d8 90%)',
      boxShadow: '0 6px 20px rgba(66, 153, 225, 0.4)',
    },
  },
  cancelButton: {
    color: '#4299e1',
    marginRight: theme.spacing(2),
  },
  cardContainer: {
    marginBottom: theme.spacing(3),
  },
  error: {
    color: 'red',
    fontSize: '0.75rem',
    marginTop: '4px',
  }
}));

const PaymentPage = ({ open, onClose, addRequest, serviceId, patientId }) => {
  const classes = useStyles();
  const [paymentType, setPaymentType] = useState('');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expirationDate: '',
    cvv: '',
    upiId: '', // Added UPI ID field
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [scenario, setScenario] = useState('');
  const [showPayment, setShowPayment] = useState(false);
  const [state, setState] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: '',
    focus: '',
  });
  const [errors, setErrors] = useState({});

  const handlePaymentTypeChange = (event) => {
    setPaymentType(event.target.value);
  };

  const handleCardDetailsChange = (event) => {
    const { name, value } = event.target;
    setCardDetails({ ...cardDetails, [name]: value });
  };

  const handleInputChange = (evt) => {
    const { name, value } = evt.target;
    
    setState((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInputFocus = (evt) => {
    setState((prev) => ({
      ...prev,
      focus: evt.target.name
    }));
  };

  const handleScenarioSubmit = () => {
    if (scenario.trim().length < 10) {
      alert('Please provide a detailed scenario (minimum 10 characters)');
      return;
    }
    setShowPayment(true);
  };

  const handleSubmit = async () => {
    if (!validateCard()) {
      return;
    }

    try {
      await addRequest();
      onClose();
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to submit request');
    }
  };

  const validateCard = () => {
    const newErrors = {};
    
    // Validate card number - only check for 16 digits
    if (!state.number || state.number.length !== 16) {
      newErrors.number = 'Card number must be 16 digits';
    }

    // Validate name - just check if not empty
    if (!state.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Validate expiry - check if exists
    if (!state.expiry) {
      newErrors.expiry = 'Expiry date is required';
    }

    // Validate CVC - check if exists
    if (!state.cvc) {
      newErrors.cvc = 'CVC is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatExpiry = (value) => {
    const expiry = value.replace(/\D/g, '');
    if (expiry.length >= 2) {
      return `${expiry.slice(0, 2)}/${expiry.slice(2, 4)}`;
    }
    return expiry;
  };

  return (
    <div className={classes.root}>
      <Container maxWidth="md">
        <IconButton onClick={onClose} color="primary">
          <ArrowBack />
        </IconButton>
        <Typography variant="h4" align="center" className={classes.title}>
          Select Payment Method
        </Typography>
        <div className={classes.paymentOption}>
          <Payment className={classes.icon} />
          <FormControl variant="outlined" className={classes.formControl}>
            <InputLabel id="payment-type-label">Payment Type</InputLabel>
            <Select
              labelId="payment-type-label"
              id="payment-type"
              value={paymentType}
              onChange={handlePaymentTypeChange}
              label="Payment Type"
            >
              <MenuItem value="">Select Payment Type</MenuItem>
              <MenuItem value="upi">UPI</MenuItem>
              <MenuItem value="card">Credit/Debit Card</MenuItem>
              <MenuItem value="cash">Cash</MenuItem>
            </Select>
            <FormHelperText>Please select your payment type</FormHelperText>
          </FormControl>
        </div>
        {paymentType === 'card' && (
          <div>
            <Box className={classes.cardContainer}>
              <Cards
                number={state.number}
                expiry={state.expiry}
                cvc={state.cvc}
                name={state.name}
                focused={state.focus}
              />
            </Box>
            <TextField
              fullWidth
              className={classes.formControl}
              label="Card Number"
              variant="outlined"
              name="number"
              value={state.number}
              onChange={(e) => {
                // Only allow digits
                const value = e.target.value.replace(/\D/g, '');
                handleInputChange({
                  target: {
                    name: 'number',
                    value: value
                  }
                });
              }}
              onFocus={handleInputFocus}
              error={!!errors.number}
              helperText={errors.number}
              inputProps={{ 
                maxLength: 16,
                pattern: '[0-9]*' 
              }}
            />
            <TextField
              fullWidth
              className={classes.formControl}
              label="Card Holder"
              variant="outlined"
              name="name"
              value={state.name}
              onChange={handleInputChange}
              onFocus={handleInputFocus}
              error={!!errors.name}
              helperText={errors.name}
            />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  className={classes.formControl}
                  label="Expiration Date"
                  variant="outlined"
                  name="expiry"
                  value={state.expiry}
                  onChange={(e) => {
                    handleInputChange({
                      target: {
                        name: 'expiry',
                        value: formatExpiry(e.target.value)
                      }
                    });
                  }}
                  onFocus={handleInputFocus}
                  error={!!errors.expiry}
                  helperText={errors.expiry}
                  inputProps={{ maxLength: 5 }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  className={classes.formControl}
                  label="CVV"
                  variant="outlined"
                  name="cvc"
                  value={state.cvc}
                  onChange={handleInputChange}
                  onFocus={handleInputFocus}
                  error={!!errors.cvc}
                  helperText={errors.cvc}
                  inputProps={{ maxLength: 4 }}
                />
              </Grid>
            </Grid>
          </div>
        )}
        {paymentType === 'upi' && (
          <TextField
            fullWidth
            className={classes.formControl}
            label="UPI ID"
            variant="outlined"
            name="upiId"
            value={cardDetails.upiId}
            onChange={handleCardDetailsChange}
          />
        )}
        {/* Display other payment details inputs based on selected payment type */}
        <Button
          variant="contained"
          className={classes.payButton}
          onClick={() => {
            if (validateCard()) {
              handleSubmit();
            }
          }}
          disabled={!paymentType || loading}
        >
          {loading && <CircularProgress size={24} className={classes.spinner} />}
          {loading ? 'Processing...' : 'Pay Now'}
        </Button>
        {error && <Typography color="error">{error}</Typography>}
      </Container>
      {/* Confirmation Dialog */}
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" style={{ color: '#2d3748', fontWeight: 600 }}>
            Request Service
          </Typography>
        </DialogTitle>
        <DialogContent className={classes.dialogContent}>
          <Box className={classes.scenarioInput}>
            <Typography variant="subtitle1" gutterBottom style={{ color: '#4a5568', fontWeight: 500 }}>
              Please describe your scenario
            </Typography>
            <TextField
              autoFocus
              multiline
              rows={4}
              variant="outlined"
              fullWidth
              placeholder="Please provide details about your medical situation and requirements..."
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
            />
          </Box>

          {showPayment && (
            <>
              <Divider style={{ margin: '20px 0' }} />
              <Box className={classes.paymentSection}>
                <Typography variant="h6" gutterBottom style={{ color: '#2d3748', fontWeight: 600 }}>
                  Payment Details
                </Typography>
                <Box className={classes.cardContainer}>
                  <Cards
                    number={state.number}
                    expiry={state.expiry}
                    cvc={state.cvc}
                    name={state.name}
                    focused={state.focus}
                  />
                </Box>
                <TextField
                  margin="dense"
                  label="Card Number"
                  name="number"
                  value={state.number}
                  onChange={(e) => {
                    // Only allow digits
                    const value = e.target.value.replace(/\D/g, '');
                    handleInputChange({
                      target: {
                        name: 'number',
                        value: value
                      }
                    });
                  }}
                  onFocus={handleInputFocus}
                  error={!!errors.number}
                  helperText={errors.number}
                  fullWidth
                  variant="outlined"
                  inputProps={{ 
                    maxLength: 16,
                    pattern: '[0-9]*' 
                  }}
                />
                <Box display="flex" gap={2} mt={2}>
                  <TextField
                    margin="dense"
                    label="Expiry Date"
                    name="expiry"
                    value={state.expiry}
                    onChange={(e) => {
                      handleInputChange({
                        target: {
                          name: 'expiry',
                          value: formatExpiry(e.target.value)
                        }
                      });
                    }}
                    onFocus={handleInputFocus}
                    error={!!errors.expiry}
                    helperText={errors.expiry}
                    fullWidth
                    variant="outlined"
                    placeholder="MM/YY"
                    inputProps={{ maxLength: 5 }}
                  />
                  <TextField
                    margin="dense"
                    label="CVC"
                    name="cvc"
                    value={state.cvc}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    error={!!errors.cvc}
                    helperText={errors.cvc}
                    fullWidth
                    variant="outlined"
                    inputProps={{ maxLength: 4 }}
                  />
                </Box>
                <TextField
                  margin="dense"
                  label="Card Holder Name"
                  name="name"
                  value={state.name}
                  onChange={handleInputChange}
                  onFocus={handleInputFocus}
                  error={!!errors.name}
                  helperText={errors.name}
                  fullWidth
                  variant="outlined"
                />
              </Box>
            </>
          )}
        </DialogContent>
        <DialogActions style={{ padding: 24 }}>
          <Button onClick={onClose} className={classes.cancelButton}>
            Cancel
          </Button>
          {!showPayment ? (
            <Button
              onClick={handleScenarioSubmit}
              className={classes.submitButton}
            >
              Continue to Payment
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className={classes.submitButton}
            >
              Submit Request
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default PaymentPage;
