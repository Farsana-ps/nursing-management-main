import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { makeStyles } from '@material-ui/core/styles';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Box,
  Divider,
} from '@material-ui/core';
import {
  Assignment as AssignmentIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
  ExitToApp as ExitToAppIcon,
  NotificationsNone as NotificationIcon,
  LocalHospital as HospitalIcon,
} from '@material-ui/icons';
import { useNavigate } from 'react-router-dom';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    background: 'linear-gradient(135deg, #f6f9fc 0%, #f1f4f9 100%)',
    minHeight: '100vh',
  },
  navbar: {
    position: "fixed",
    top: 0,
    width: '100%',
    zIndex: 1100,
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(66, 153, 225, 0.08)',
  },
  headerContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: '8px 16px',
  },
  title: {
    background: 'linear-gradient(45deg, #4299e1, #667eea)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '800',
    fontSize: '1.5rem',
  },
  profileSection: {
    marginBottom: 32,
    background: 'white',
    borderRadius: 24,
    boxShadow: '0 4px 30px rgba(66, 153, 225, 0.06)',
    overflow: 'hidden',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-4px)',
    },
  },
  profileHeader: {
    background: 'linear-gradient(120deg, #4299e1, #667eea)',
    padding: '32px 24px',
    color: 'white',
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: 16,
    padding: '24px',
    background: '#ffffff',
  },
  statItem: {
    textAlign: 'center',
    padding: '24px 16px',
    borderRadius: 16,
    background: 'linear-gradient(135deg, #ffffff 0%, #f8faff 100%)',
    boxShadow: '0 2px 15px rgba(66, 153, 225, 0.06)',
    border: '1px solid rgba(66, 153, 225, 0.08)',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 20px rgba(66, 153, 225, 0.12)',
    },
  },
  actionCard: {
    background: 'white',
    borderRadius: 24,
    height: '100%',
    transition: 'all 0.3s ease',
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer',
    border: '1px solid rgba(66, 153, 225, 0.08)',
    '&:hover': {
      transform: 'translateY(-6px)',
      boxShadow: '0 20px 40px rgba(66, 153, 225, 0.12)',
    },
  },
  cardIcon: {
    width: 80,
    height: 80,
    borderRadius: '24px',
    background: 'linear-gradient(135deg, #4299e1, #667eea)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    marginBottom: 24,
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'rotate(5deg)',
    },
  },
  actionButton: {
    background: 'linear-gradient(135deg, #4299e1 0%, #667eea 100%)',
    color: 'white',
    padding: '12px 32px',
    borderRadius: '16px',
    textTransform: 'none',
    fontSize: '1rem',
    fontWeight: 600,
    boxShadow: '0 4px 15px rgba(66, 153, 225, 0.2)',
    transition: 'all 0.3s ease',
    '&:hover': {
      background: 'linear-gradient(135deg, #3182ce 0%, #5a67d8 100%)',
      boxShadow: '0 8px 25px rgba(66, 153, 225, 0.3)',
      transform: 'translateY(-2px)',
    },
  },
  gridContainer: {
    marginTop: 16,
  }
}));

const NurseHomepage = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const nurseDetails = JSON.parse(localStorage.getItem('user') || '{}');

  const [jobStats, setJobStats] = useState({
    total_jobs: 0,
    completed_jobs: 0
  });

  useEffect(() => {
    const fetchJobStats = async () => {
      try {
        const response = await axios.get(`http://localhost:8081/api/get/${nurseDetails.id}/job-stats`);
        setJobStats(response.data);
      } catch (error) {
        console.error("Failed to fetch nurse job stats:", error);
      }
    };

    if (nurseDetails.id) {
      fetchJobStats();
    }
  }, [nurseDetails.id]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/Login');
  };

  return (
    <div className={classes.root}>
      <AppBar position="fixed" className={classes.navbar} elevation={0}>
        <Toolbar>
          <div className={classes.headerContainer}>
            <Typography variant="h6" className={classes.title}>
              <HospitalIcon style={{ marginRight: 8 }} />
              Nurse Dashboard
            </Typography>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <IconButton>
                <NotificationIcon style={{ color: '#4299e1' }} />
              </IconButton>
              <Divider orientation="vertical" flexItem />
              <Avatar style={{ backgroundColor: '#4299e1' }}>
                {nurseDetails.name?.[0] || 'N'}
              </Avatar>
              <IconButton onClick={handleLogout}>
                <ExitToAppIcon style={{ color: '#4299e1' }} />
              </IconButton>
            </div>
          </div>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" style={{ marginTop: 100, padding: '24px' }}>
        <Box className={classes.profileSection}>
          <Box className={classes.profileHeader}>
            <Typography variant="h4" gutterBottom>
              Welcome back, {nurseDetails.name || 'Nurse'}
            </Typography>
          </Box>

          <Box className={classes.statsContainer}>
            <Box className={classes.statItem}>
              <Typography variant="h3" style={{ color: '#4299e1', fontWeight: 'bold', marginBottom: 8 }}>
                {jobStats.total_jobs}
              </Typography>
              <Typography variant="subtitle1" style={{ color: '#718096' }}>
                Total Jobs
              </Typography>
            </Box>
            <Box className={classes.statItem}>
              <Typography variant="h3" style={{ color: '#4299e1', fontWeight: 'bold', marginBottom: 8 }}>
                {jobStats.completed_jobs}
              </Typography>
              <Typography variant="subtitle1" style={{ color: '#718096' }}>
                Completed
              </Typography>
            </Box>
          </Box>
        </Box>

        <Grid container spacing={4} className={classes.gridContainer}>
  <Grid item xs={12} sm={6} md={4}>
    <Paper className={classes.actionCard} onClick={() => navigate("/NurseJobs")}>
      <Box p={4}>
        <Box className={classes.cardIcon}>
          <AssignmentIcon style={{ fontSize: 35, color: 'white' }} />
        </Box>
        <Typography variant="h6" align="center" gutterBottom>
          View Jobs
        </Typography>
        <Typography variant="body2" color="textSecondary" align="center" paragraph>
          Check your current assignments and pending tasks
        </Typography>
        <Button fullWidth className={classes.actionButton}>
          View Jobs
        </Button>
      </Box>
    </Paper>
  </Grid>

  <Grid item xs={12} sm={6} md={4}>
    <Paper className={classes.actionCard} onClick={() => navigate("/NurseCompletedJobs")}>
      <Box p={4}>
        <Box className={classes.cardIcon}>
          <AssignmentTurnedInIcon style={{ fontSize: 35, color: 'white' }} />
        </Box>
        <Typography variant="h6" align="center" gutterBottom>
          Completed Jobs
        </Typography>
        <Typography variant="body2" color="textSecondary" align="center" paragraph>
          Review tasks you've finished
        </Typography>
        <Button fullWidth className={classes.actionButton}>
          View Completed Jobs
        </Button>
      </Box>
    </Paper>
  </Grid>

  <Grid item xs={12} sm={6} md={4}>
    <Paper className={classes.actionCard} onClick={() => navigate("/NurseFeedbacks")}>
      <Box p={4}>
        <Box className={classes.cardIcon}>
          <AssignmentTurnedInIcon style={{ fontSize: 35, color: 'white' }} />
        </Box>
        <Typography variant="h6" align="center" gutterBottom>
          View Feedbacks
        </Typography>
        <Typography variant="body2" color="textSecondary" align="center" paragraph>
          Read patient or supervisor feedback for your jobs
        </Typography>
        <Button fullWidth className={classes.actionButton}>
          View Feedbacks
        </Button>
      </Box>
    </Paper>
  </Grid>
</Grid>

      </Container>
    </div>
  );
};

export default NurseHomepage;
