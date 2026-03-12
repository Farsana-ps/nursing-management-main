import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
  Container,
  Typography,
  Grid,
  Paper,
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Avatar,
  Box,
  Divider,
  Card,
  CardContent,
  Badge,
  Chip,
  LinearProgress,
} from '@material-ui/core';
import {
  ExitToApp as ExitToAppIcon,
  Dashboard as DashboardIcon,
  NotificationsNone as NotificationIcon,
  History as HistoryIcon,
  LocalHospital as HospitalIcon,
  AccessTime as TimeIcon,
  Star as StarIcon,
  LocationOn as LocationIcon,
  Phone as PhoneIcon,
  Email as EmailIcon,
} from '@material-ui/icons';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import patient from './patient.jpg';
import PaymentPage from './Payment';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    background: 'linear-gradient(135deg, #f0f7ff 0%, #e8f0fe 100%)',
    minHeight: '100vh',
  },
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
  headerActions: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(2),
  },
  title: {
    background: 'linear-gradient(45deg, #4299e1, #667eea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '800',
    fontSize: '1.5rem',
  },
  profileSection: {
    marginBottom: theme.spacing(4),
    background: 'white',
    borderRadius: theme.spacing(3),
    boxShadow: '0 4px 20px rgba(66, 153, 225, 0.08)',
    overflow: 'hidden',
  },
  profileHeader: {
    background: 'linear-gradient(45deg, #4299e1, #667eea)',
    padding: theme.spacing(3),
    color: 'white',
  },
  profileContent: {
    padding: theme.spacing(3),
    display: 'flex',
    gap: theme.spacing(4),
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: '50%',
    border: '4px solid white',
    boxShadow: '0 4px 15px rgba(66, 153, 225, 0.2)',
    marginTop: -75,
  },
  profileStats: {
    display: 'flex',
    gap: theme.spacing(4),
    padding: theme.spacing(2, 3),
    background: 'rgba(66, 153, 225, 0.05)',
  },
  statItem: {
    textAlign: 'center',
  },
  serviceCard: {
    background: 'white',
    borderRadius: theme.spacing(2),
    height: '100%',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 12px 25px rgba(66, 153, 225, 0.15)',
      '& $serviceIcon': {
        transform: 'scale(1.1)',
      },
    },
  },
  serviceIcon: {
    width: 70,
    height: 70,
    borderRadius: '50%',
    background: 'linear-gradient(45deg, #4299e1, #667eea)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    marginBottom: theme.spacing(2),
    transition: 'transform 0.3s ease',
  },
  actionButton: {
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
  infoChip: {
    margin: theme.spacing(0.5),
    background: 'rgba(66, 153, 225, 0.1)',
    color: '#4299e1',
    '& .MuiChip-icon': {
      color: '#4299e1',
    },
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(2),
    backgroundColor: 'rgba(66, 153, 225, 0.1)',
    '& .MuiLinearProgress-bar': {
      background: 'linear-gradient(45deg, #4299e1, #667eea)',
    },
  },
}));

const PatientHome = () => {
  const classes = useStyles();
  const [categories, setCategories] = useState([]);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [selectedServiceId, setSelectedService] = useState(null);
  const navigate = useNavigate();
  const userDetails = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.clear('user');
    navigate('/Login');
  };

  const fetchAllCategory = async () => {
    try {
      const res = await axios.get('http://localhost:8081/api/get/getAllCategories');
      if (res.data && res.data.data) {
        setCategories(res.data.data);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      // Add error handling here - maybe show a message to the user
    }
  };

  const addRequest = async () => {
    try {
      const res = await axios.post('http://localhost:8081/api/add/addRequest', {
        service: selectedServiceId,
        patient_id: userDetails.id,
      });
      alert(res.data.message);
    } catch (error) {
      console.error('Error adding request:', error);
      alert(error);
    }
  };

  useEffect(() => {
    fetchAllCategory();
  }, []);

  const handleOpenPaymentDialog = (serviceId) => {
    setSelectedService(serviceId);
    setShowPaymentDialog(true);
  };

  const handleClosePaymentDialog = () => {
    setShowPaymentDialog(false);
  };

  return (
    <div className={classes.root}>
      <AppBar position="fixed" className={classes.navbar} elevation={0}>
        <Toolbar>
          <div className={classes.headerContainer}>
            <Typography variant="h6" className={classes.title}>
              <HospitalIcon style={{ marginRight: 8 }} />
              Patient Dashboard
            </Typography>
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
                <NotificationIcon style={{ color: '#6366f1' }} />
              </IconButton>
              <Divider orientation="vertical" flexItem />
              <Avatar src={patient} />
              <IconButton onClick={handleLogout}>
                <ExitToAppIcon style={{ color: '#6366f1' }} />
              </IconButton>
            </div>
          </div>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" style={{ marginTop: 100, padding: '24px' }}>
        <Box className={classes.profileSection}>
          <Box className={classes.profileHeader}>
            <Typography variant="h4" gutterBottom>
              Patient Dashboard
            </Typography>
          </Box>
          
          <Box className={classes.profileContent}>
            <img src={patient} alt="Patient" className={classes.profileImage} />
            <Box flex={1}>
              <Typography variant="h4" gutterBottom style={{ fontWeight: 600 }}>
                {userDetails.name || 'John Doe'}
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Chip
                    icon={<EmailIcon />}
                    label={userDetails.email || 'john@example.com'}
                    className={classes.infoChip}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Chip
                    icon={<PhoneIcon />}
                    label={userDetails.phone || '123-456-7890'}
                    className={classes.infoChip}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Chip
                    icon={<LocationIcon />}
                    label={userDetails.address || '123 Main St, City, Country'}
                    className={classes.infoChip}
                  />
                </Grid>
              </Grid>
            </Box>
          </Box>

          <Divider />
          
          <Box className={classes.profileStats}>
            <div className={classes.statItem}>
              <Typography variant="h6">5</Typography>
              <Typography variant="body2" color="textSecondary">Total Bookings</Typography>
            </div>
            <div className={classes.statItem}>
              <Typography variant="h6">4.8</Typography>
              <Typography variant="body2" color="textSecondary">Rating</Typography>
            </div>
            <div className={classes.statItem}>
              <Typography variant="h6">2</Typography>
              <Typography variant="body2" color="textSecondary">Active Services</Typography>
            </div>
          </Box>
        </Box>

        <Box mb={4}>
          <Typography variant="h5" gutterBottom style={{ fontWeight: 600 }}>
            Available Services ({categories.length})
          </Typography>
          <Grid container spacing={3}>
            {categories && categories.length > 0 ? (
              categories.map((service) => (
                <Grid item xs={12} sm={6} md={4} key={service.id}>
                  <Paper className={classes.serviceCard}>
                    <CardContent>
                      <Box className={classes.serviceIcon}>
                        <HospitalIcon style={{ fontSize: 35, color: 'white' }} />
                      </Box>
                      <Typography variant="h6" gutterBottom align="center">
                        {service.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" paragraph align="center">
                        {service.description || 'Professional nursing care service'}
                      </Typography>
                      
                      <Box mb={2}>
                        <Box display="flex" justifyContent="space-between">
                          <Chip
                            size="small"
                            icon={<TimeIcon />}
                            label="24/7 Available"
                            className={classes.infoChip}
                          />
                          <Chip
                            size="small"
                            icon={<StarIcon />}
                            label="4.8/5"
                            className={classes.infoChip}
                          />
                        </Box>
                      </Box>
                      
                      <Button
                        fullWidth
                        className={classes.actionButton}
                        onClick={() => handleOpenPaymentDialog(service.id)}
                      >
                        Request Service
                      </Button>
                    </CardContent>
                  </Paper>
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography variant="body1" color="textSecondary" align="center">
                  No services available at the moment.
                </Typography>
              </Grid>
            )}
          </Grid>
        </Box>
      </Container>

      {showPaymentDialog && (
        <PaymentPage 
          open={showPaymentDialog} 
          onClose={handleClosePaymentDialog} 
          addRequest={addRequest}
        />
      )}
    </div>
  );
};

export default PatientHome;

