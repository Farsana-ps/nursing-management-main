import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { 
  Container, 
  Paper, 
  Typography, 
  Table, 
  TableHead, 
  TableBody, 
  TableRow, 
  TableCell, 
  Button, 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField,
  Box,
  Chip
} from '@material-ui/core';
import {
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Star as StarIcon
} from '@material-ui/icons';
import axios from 'axios';
import PatientNavbar from './PatientNavbar';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    background: 'linear-gradient(135deg, #f0f7ff 0%, #e8f0fe 100%)',
    minHeight: '100vh',
    paddingTop: '100px',
  },
  container: {
    padding: theme.spacing(3),
  },
  paper: {
    background: 'white',
    borderRadius: theme.spacing(2),
    boxShadow: '0 4px 20px rgba(66, 153, 225, 0.08)',
    overflow: 'hidden',
  },
  tableHeader: {
    backgroundColor: 'rgba(66, 153, 225, 0.05)',
    '& .MuiTableCell-head': {
      color: '#2d3748',
      fontWeight: 600,
      fontSize: '0.95rem',
    },
  },
  statusChip: {
    borderRadius: '15px',
    padding: '8px 12px',
  },
  feedbackButton: {
    background: 'linear-gradient(45deg, #4299e1 30%, #667eea 90%)',
    color: 'white',
    padding: '8px 24px',
    borderRadius: '25px',
    textTransform: 'none',
    fontWeight: '600',
    boxShadow: '0 4px 15px rgba(66, 153, 225, 0.3)',
    '&:hover': {
      background: 'linear-gradient(45deg, #3182ce 30%, #5a67d8 90%)',
      boxShadow: '0 6px 20px rgba(66, 153, 225, 0.4)',
    },
  },
  dialogTitle: {
    background: 'linear-gradient(45deg, #4299e1, #667eea)',
    color: 'white',
    marginBottom: theme.spacing(2),
  },
  dialogContent: {
    padding: theme.spacing(3),
  },
  feedbackField: {
    '& .MuiOutlinedInput-root': {
      borderRadius: theme.spacing(2),
    },
  },
}));

const History = () => {
  const classes = useStyles();
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [feedback, setFeedback] = useState('');
  const userDetailsstring = localStorage.getItem('user');
  const userDetails = JSON.parse(userDetailsstring);

  const [existingFeedbacks, setExistingFeedbacks] = useState([]);
  useEffect(() => {
    fetchAllJobs();
    fetchExistingFeedbacks();
  }, []);
  

  const fetchAllJobs = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/getAllRequests");
      setJobs(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchExistingFeedbacks = async () => {
    try {
      const res = await axios.get(`http://localhost:8081/api/get/${userDetails.id}/patient-feedbacks`);
      setExistingFeedbacks(res.data); // Assuming API returns an array of feedbacks
    } catch (error) {
      console.log("Error fetching existing feedbacks:", error);
    }
  };
  
  const handleAddFeedback = (job) => {
    setSelectedJob(job);
  };

  const handleCloseDialog = () => {
    setSelectedJob(null);
    setFeedback('');
  };

  const handleSubmitFeedback = async () => {
    try {
      const res = await axios.post("http://localhost:8081/api/add/addFeedback", {
        nurse_id: selectedJob.nurse_id,
        patient_id: userDetails.id,
        service_id: selectedJob.id,
        feedback: feedback,
      });
      console.log(res.data.message);
      alert(res.data.message);
      handleCloseDialog();
    } catch (error) {
      console.error('Error adding feedback:', error);
      alert(error);
    }
  };
  const hasGivenFeedback = (job) => {
    return existingFeedbacks.some(fb => fb.service_id === job.id && fb.nurse_id === job.nurse_id);
  };
  

  return (
    <>
      <PatientNavbar />
      <div className={classes.root}>
        <Container maxWidth="lg" className={classes.container}>
          <Box mb={4}>
            <Typography variant="h4" style={{ fontWeight: 600, color: '#2d3748' }}>
              Booking History
            </Typography>
            <Typography variant="body1" color="textSecondary" gutterBottom>
              View and manage your service requests
            </Typography>
          </Box>
          
          <Paper className={classes.paper}>
            <Table>
              <TableHead>
                <TableRow className={classes.tableHeader}>
                  <TableCell>ID</TableCell>
                  <TableCell>Service</TableCell>
                  <TableCell>Patient Name</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs && jobs.filter((item) => item.patient_id === userDetails.id).map((job, index) => (
                  <TableRow key={job.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{job.service_name}</TableCell>
                    <TableCell>{job.patient_name}</TableCell>
                    <TableCell>
                      <Chip
                        icon={job.status === 'completed' ? <CheckCircleIcon /> : <ScheduleIcon />}
                        label={job.status}
                        className={classes.statusChip}
                        style={{
                          backgroundColor: job.status === 'completed' 
                            ? 'rgba(72, 187, 120, 0.1)' 
                            : 'rgba(237, 137, 54, 0.1)',
                          color: job.status === 'completed' 
                            ? '#2f855a' 
                            : '#c05621'
                        }}
                      />
                    </TableCell>
                    <TableCell>
  {job.status == 'completed' ? (
    hasGivenFeedback(job) ? (
      <Typography variant="body2" style={{ color: '#4A5568', fontWeight: 500 }}>
        Feedback Given
      </Typography>
    ) : (
      <Button 
        variant='contained' 
        className={classes.feedbackButton}
        startIcon={<StarIcon />}
        onClick={() => handleAddFeedback(job)}
      >
        Add Feedback
      </Button>
    )
  ) : (
    <Typography variant="body2" color="textSecondary">
      Pending completion
    </Typography>
  )}
</TableCell>

                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </div>

      <Dialog 
        open={selectedJob !== null} 
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle className={classes.dialogTitle}>
          Add Your Feedback
        </DialogTitle>
        <DialogContent className={classes.dialogContent}>
          <TextField
            multiline
            rows={4}
            variant="outlined"
            fullWidth
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Share your experience with the service..."
            className={classes.feedbackField}
          />
        </DialogContent>
        <DialogActions style={{ padding: 24 }}>
          <Button 
            onClick={handleCloseDialog} 
            style={{ color: '#4299e1' }}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSubmitFeedback} 
            className={classes.feedbackButton}
          >
            Submit Feedback
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default History;
