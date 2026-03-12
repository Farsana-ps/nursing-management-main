import React, { useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Grid, Paper, Typography, TextField, Button, AppBar, Toolbar } from '@material-ui/core';
import banner from './NursesLoginbackground.jpg';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)),url('${banner}')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  paper: {
    padding: theme.spacing(3),
    backgroundColor: 'rgba(0,0,0,0.5)', // Background color
    textAlign: 'center',
    color: theme.palette.text.secondary,
    borderRadius: theme.spacing(2),
    boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.1)',
  },
  button: {
    backgroundColor: '#8c8d8f',
    color: 'black',
    marginTop: theme.spacing(2),
    '&:hover': {
      backgroundColor: 'white',
    },
  },
  form: {
    width: '100%',
    marginTop: theme.spacing(1),
    
  },
  submit: {
    margin: theme.spacing(3, 0, 2),
    backgroundColor: '#3fa8b0',
    color: 'white',
    '&:hover': {
      backgroundColor: '#21777d',
    },
  },
  adminLoginButton: {
    margin: theme.spacing(1, 0),
    backgroundColor: '#3fa8b0',
    color: 'white',
    '&:hover': {
      backgroundColor: '#21777d',
    },
  },
  backButton: {
    margin: theme.spacing(1, 0),
    backgroundColor: 'white',
    color: '#5d7278',
    '&:hover': {
      backgroundColor: '#f2f2f2',
      color:"#6b7375"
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
  notchedOutline: {
    borderColor: '#525357 !important', // Border color
  },
}));

const LoginPage = () => {
  const classes = useStyles();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!isAdminLogin){
    try {
      const response = await axios.post('http://localhost:8081/api/auth/Nurselogin', {
        email: username,
        password: password
      });
      if (response.status === 200) { 
        const user = response.data.user;
        localStorage.setItem('user', JSON.stringify(user));
        navigate("/NurseHome");
        setError('');
      } else {
        setError('Invalid username or password');
      }
    } catch (error) {
      console.error('Error during login:', error);
      setError('An error occurred during login');
    }
  }else{
    try {
      const response = await axios.post('http://localhost:8081/api/auth/Adminlogin', {
        email: username,
        password: password
      });
      if (response.status === 200) { 
        navigate("/AdminHome")
        setError('');
      } else {
        setError('Invalid username or password');
      }
    } catch (error) {
      console.error('Error during login:', error);
      setError('An error occurred during login');
    }
  }
  };
  

  const handleAdminLogin = () => {
    setIsAdminLogin(true);
  };

  const handleBack = () => {
    setIsAdminLogin(false);
  };

  return (
    <>
          <AppBar position="static" className={classes.navbar}>
        <Toolbar>
          <Typography variant="h6" className={classes.title}>
            Nursing Care Management System
          </Typography>
          <Button color="inherit" style={{ color: "#3fa8b0" }} onClick={(e) => navigate('/Login')} >
            Patient Login
          </Button>
        </Toolbar>
      </AppBar>
    <div className={classes.root}>
      <Container component="main" maxWidth="xs">
        <Grid container justify="center" alignItems="center" style={{ minHeight: '100vh' }}>
          <Grid item xs={12}>
            <Paper className={classes.paper}>
              <Typography component="h1" variant="h5" style={{color:"white"}}>
                {isAdminLogin ? 'Admin Login' : 'Login'}
              </Typography>
              <form className={classes.form} onSubmit={handleSubmit}>
                <TextField
                  variant="outlined"
                  margin="normal"
                  required
                  fullWidth
                  id="username"
                  label="Username"
                  name="username"
                  autoFocus
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  InputLabelProps={{ style: { color: '#525357' } }} // Change placeholder color
                  InputProps={{
                    style: {
                      color: '#fff', // Text color
                    },
                    classes: {
                      notchedOutline: classes.notchedOutline, // Custom border color
                    },
                  }}
                />
                <TextField
                  variant="outlined"
                  margin="normal"
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputLabelProps={{ style: { color: '#525357' } }} // Change placeholder color
                  InputProps={{
                    style: {
                      color: '#fff', // Text color
                    },
                    classes: {
                      notchedOutline: classes.notchedOutline, // Custom border color
                    },
                  }}
                />
                {error && <Typography variant="body2" color="error">{error}</Typography>}
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  className={classes.submit}
                  onClick={handleSubmit}
                >
                  {isAdminLogin ? 'Admin Sign In' : 'Sign In'}
                </Button>
              </form>
              {!isAdminLogin ? (
                <Button
                  fullWidth
                  variant="contained"
                  className={classes.button}
                  onClick={handleAdminLogin}
                >
                  Admin Login
                </Button>
              ) : (
                <Button
                  fullWidth
                  variant="text"
                  className={classes.backButton}
                  onClick={handleBack}
                >
                  Back
                </Button>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </div>
    </>
  );
};

export default LoginPage;
