import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Typography, AppBar, Toolbar, IconButton } from '@material-ui/core';
import { PersonAdd as PersonAddIcon, SupervisorAccount as SupervisorAccountIcon, Assignment as AssignmentIcon, Category as CategoryIcon, AssignmentTurnedIn as AssignmentTurnedInIcon, Feedback as FeedbackIcon, WorkOutline as WorkOutlineIcon, ExitToApp as ExitToAppIcon, ArrowBack } from '@material-ui/icons';
import { Link, useNavigate } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
  },
  paper: {
    padding: theme.spacing(3),
    textAlign: 'center',
    color: theme.palette.text.secondary,
    borderRadius: theme.spacing(2), // Rounded corners
    boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)', // Decreased box shadow
    transition: 'transform 0.3s ease-in-out', // Smooth hover effect
    '&:hover': {
      transform: 'scale(1.05)', // Scale up on hover
    },
  },
  icon: {
    fontSize: 60,
    marginBottom: theme.spacing(2),
    color: '#3fa8b0',
  },
  button: {
    marginTop: theme.spacing(2),
    backgroundColor: '#3fa8b0',
    color: 'white',
    '&:hover': {
      backgroundColor: '#21777d',
    },
  },
  title: {
    flexGrow: 1,
    color:"#3fa8b0"
  },
  navbar: {
    backgroundColor: 'white', // Transparent background
    borderBottom: '2px solid #3fa8b0', // Bottom border
    boxShadow: 'none', // No box shadow
    position:"fixed"
  },
}));
const NurseNavbar = () => {
    const classes = useStyles();
    const navigate = useNavigate();
    const handleLogout = () => {

      localStorage.clear("user");
      navigate("/Login")
  };
  return (
    <div>
    <AppBar position="static" className={classes.navbar}>
        <Toolbar>
        <IconButton component={Link} to="/NurseHome" color="inherit">
          <ArrowBack style={{color:"#3fa8b0"}}/>
        </IconButton>
          <Typography variant="h6" className={classes.title}>
            Nursing Care Management System
          </Typography>
          <IconButton color="inherit" onClick={handleLogout}>
            <ExitToAppIcon style={{color:"#3fa8b0"}} />
          </IconButton>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default NurseNavbar