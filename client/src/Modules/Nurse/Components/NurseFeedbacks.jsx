import React, { useEffect, useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  makeStyles,
} from '@material-ui/core';
import { ArrowBack } from '@material-ui/icons';
import axios from 'axios';
import { Link } from 'react-router-dom';
import NurseNavbar from './NurseNavbar';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    padding: theme.spacing(3),
  },
  paper: {
    padding: theme.spacing(3),
    borderRadius: theme.spacing(2),
    boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.3s ease-in-out',
    '&:hover': {
      transform: 'scale(1.02)',
    },
  },
  title: {
    marginBottom: theme.spacing(3),
    fontWeight: 600,
    color: '#2c5282',
  },
}));

const NurseFeedbacks = () => {
  const classes = useStyles();
  const [feedbacks, setFeedbacks] = useState([]);

  const nurse = JSON.parse(localStorage.getItem('user') || '{}');
//   console.log(nurse);
  

  useEffect(() => {
    if (nurse?.id) {
      fetchNurseFeedbacks(nurse.id);
    }
  }, [nurse]);

  const fetchNurseFeedbacks = async () => {
    try {
      const res = await axios.get(`http://localhost:8081/api/get/${nurse.id}/feedbacks`);
      setFeedbacks(res.data || []);
      console.log(res.data);
      
    } catch (error) {
      console.error("Failed to fetch feedbacks:", error);
    }
  };

  return (
    <>
      <NurseNavbar/>
      <div className={classes.root}>
        <IconButton component={Link} to="/NurseHome" color="inherit">
          <ArrowBack />
        </IconButton>
        <Container maxWidth="md">
          <Paper className={classes.paper}>
            <Typography variant="h5" className={classes.title}>
              My Feedbacks
            </Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Patient Name</strong></TableCell>
                  <TableCell><strong>Feedback</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {feedbacks.length > 0 ? (
                  feedbacks.map((feedback, index) => (
                    <TableRow key={feedback.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell>{feedback.patient_name}</TableCell>
                      <TableCell>{feedback.feedback}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No feedbacks found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </div>
    </>
  );
};

export default NurseFeedbacks;
