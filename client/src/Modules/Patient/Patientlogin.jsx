import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Typography, Button, AppBar, Toolbar, TextField } from '@material-ui/core';
import { ExitToApp } from '@material-ui/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios for making HTTP requests
import backgroundImage from '../../Homebg.jpeg'; // Import your background image

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    minHeight: '88.2vh',
    paddingTop: theme.spacing(8),
    paddingBottom: theme.spacing(1),
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    overflowY: "hidden"
  },
  content: {
    textAlign: 'center',
    color: '#fff',
    marginBottom: theme.spacing(4),
  },
  button: {
    backgroundColor: '#8c8d8f',
    color: 'black',
    marginTop: theme.spacing(2),
    '&:hover': {
      backgroundColor: 'white',
    },
  },
  title: {
    flexGrow: 1,
    color: "#3fa8b0"
  },
  navbar: {
    backgroundColor: 'rgba(0,0,0,0.8)', // Transparent background
    borderBottom: '2px solid #3fa8b0', // Bottom border
    boxShadow: 'none', // No box shadow
    position: "fixed",
    width: '100%',
  },
  form: {
    width: '50%',
    marginTop: theme.spacing(1),
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: "center",
    marginLeft: "25%",
    backgroundColor: 'rgba(0,0,0,0.5)', // Background color
    padding: theme.spacing(3), // Add some padding
    borderRadius: theme.spacing(2), // Rounded corners
  },
  notchedOutline: {
    borderColor: '#525357 !important', // Border color
  },
}));

const HomePage = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:8081/api/auth/PatientLogin', {
        email: registrationNumber,
        password: phoneNumber
      });
      console.log(response.data.message);
      const user = response.data.user;
      localStorage.setItem('user', JSON.stringify(user));
        alert(response.data.message)
        navigate("/PatientHome")
    } catch (error) {
      console.error('Error during login:', error.response.data.error);
      alert(error)
    }
  };

  return (
    <>
      <AppBar position="static" className={classes.navbar}>
        <Toolbar>
          <Typography variant="h6" className={classes.title}>
            Nursing Care Management System
          </Typography>
          <Button color="inherit" style={{ color: "#3fa8b0" }} onClick={(e) => navigate('/AdministrativeLogin')} >
            Administrative Login
          </Button>
        </Toolbar>
      </AppBar>
      <div className={classes.root}>
        <Container maxWidth="md">
          <Typography variant="h3" className={classes.content} style={{ fontWeight: 600 }}>
            Welcome to Our Hospital
          </Typography>
          <Typography variant="body1" className={classes.content} style={{ fontSize: '1.2rem' }}>
            We are committed to providing high-quality healthcare services to our community.
          </Typography>
          <div className={classes.form}>
            <Typography variant="h5" style={{ marginBottom: '16px', color: '#fff' }}>Patient Login</Typography>
            <TextField
              variant="outlined"
              margin="normal"
              fullWidth
              id="registrationNumber"
              label="Registration Number"
              name="registrationNumber"
              value={registrationNumber}
              onChange={(e) => setRegistrationNumber(e.target.value)}
              InputLabelProps={{ style: { color: '#525357' } }}
              InputProps={{
                style: {
                  color: '#fff',
                },
                classes: {
                  notchedOutline: classes.notchedOutline,
                },
              }}
            />
            <TextField
              variant="outlined"
              margin="normal"
              fullWidth
              id="phoneNumber"
              label="Phone Number"
              name="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              InputLabelProps={{ style: { color: '#525357' } }}
              InputProps={{
                style: {
                  color: '#fff',
                },
                classes: {
                  notchedOutline: classes.notchedOutline,
                },
              }}
            />
            <Button
              fullWidth
              variant="contained"
              className={classes.button}
              onClick={handleLogin} // Call handleLogin function on button click
            >
              Sign In
            </Button>
          </div>
        </Container>
      </div>
    </>
  );
};

export default HomePage;
