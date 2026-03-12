import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { 
  Typography, 
  AppBar, 
  Toolbar, 
  IconButton, 
  Avatar,
  Button,
  Divider
} from '@material-ui/core';
import { 
  ExitToApp as ExitToAppIcon, 
  ArrowBack,
  NotificationsNone as NotificationIcon,
  History as HistoryIcon
} from '@material-ui/icons';
import { Link, useNavigate } from 'react-router-dom';
import patient from '../patient.jpg';

const useStyles = makeStyles((theme) => ({
  navbar: {
    position: "fixed",
    top: 0,
    width: '100%',
    zIndex: 1100,
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(66, 153, 225, 0.1)',
  },
  headerContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: theme.spacing(1, 2),
  },
  title: {
    background: 'linear-gradient(45deg, #4299e1, #667eea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '800',
    fontSize: '1.5rem',
  },
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
  },
  backButton: {
    color: '#4299e1',
    marginRight: theme.spacing(2),
  },
  historyButton: {
    color: '#4299e1',
    borderColor: '#4299e1',
    borderRadius: '25px',
    textTransform: 'none',
    '&:hover': {
      backgroundColor: 'rgba(66, 153, 225, 0.1)',
    },
  }
}));

const PatientNavbar = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.clear("user");
    navigate("/Login");
  };

  return (
    <AppBar position="fixed" className={classes.navbar} elevation={0}>
      <Toolbar>
        <div className={classes.headerContainer}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <IconButton 
              component={Link} 
              to="/PatientHome" 
              className={classes.backButton}
            >
              <ArrowBack />
            </IconButton>
            <Typography variant="h6" className={classes.title}>
              Nursing Care Management System
            </Typography>
          </div>
          <div className={classes.headerActions}>
            <Button
              variant="outlined"
              className={classes.historyButton}
              startIcon={<HistoryIcon />}
              onClick={() => navigate('/PatientHistory')}
            >
              Booking History
            </Button>
            <IconButton>
              <NotificationIcon style={{ color: '#4299e1' }} />
            </IconButton>
            <Divider orientation="vertical" flexItem />
            <Avatar src={patient} />
            <IconButton onClick={handleLogout}>
              <ExitToAppIcon style={{ color: '#4299e1' }} />
            </IconButton>
          </div>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default PatientNavbar;