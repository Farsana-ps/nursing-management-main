import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Paper, Typography, Table, TableHead, TableBody, TableRow, TableCell, IconButton, Button } from '@material-ui/core';
import { ArrowBack } from '@material-ui/icons';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    padding: theme.spacing(3),
  },
  paper: {
    padding: theme.spacing(3),
    textAlign: 'center',
    color: theme.palette.text.secondary,
    borderRadius: theme.spacing(2),
    boxShadow: '0px 2px 10px rgba(0, 0, 0, 0.05)',
    transition: 'transform 0.3s ease-in-out',
    '&:hover': {
      transform: 'scale(1.05)',
    },
  },
  title: {
    marginBottom: theme.spacing(3),
  },
}));

const Feedbacks = () => {
  const classes = useStyles();
  const [feedbacks, setFeedbacks] = useState([]);
  const [userMap, setUserMap] = useState({});
  const [patientMap, setPatientMap] = useState({});
  const [serviceMap, setServiceMap] = useState({});

  useEffect(() => {
    fetchFeedbacks();
    fetchUsers();
    fetchPatients();
    fetchServices();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/getAllFeedbacks");
      setFeedbacks(res.data.data);
      console.log(res.data.data);
      
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUsers = async () => {
    try {
        const res = await axios.get("http://localhost:8081/api/get/getAllNurses");
        setUserMap(res.data.data);
      } catch (error) {
        console.log(error);
      }
  };

  const fetchPatients = async () => {
    try {
        const res = await axios.get("http://localhost:8081/api/get/getAllPatients");
        setPatientMap(res.data.data);
      } catch (error) {
        console.log(error);
      }
  };

  const fetchServices = async () => {
    try {
        const res = await axios.get("http://localhost:8081/api/get/getAllCategory");
        setServiceMap(res.data.data);
      } catch (error) {
        console.log(error);
      }
  };

  console.log(feedbacks);

  return (
    <>
      <Navbar />
      <div className={classes.root}>
        <IconButton component={Link} to="/NurseHome" color="inherit">
          <ArrowBack />
        </IconButton>
        <Container maxWidth="md">
          <Paper className={classes.paper}>
            <Typography variant="h5" className={classes.title}>View Feedbacks</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell style={{ fontWeight: "800" }}>ID</TableCell>
                  {/* <TableCell style={{ fontWeight: "800" }}>Service</TableCell> */}
                  <TableCell style={{ fontWeight: "800" }}>Patient Name</TableCell>
                  <TableCell style={{ fontWeight: "800" }}>Nurse</TableCell>
                  <TableCell style={{ fontWeight: "800" }}>Feedback</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {feedbacks.map((feedback, index) => (
                  <TableRow key={feedback.id}>
                    <TableCell>{index + 1}</TableCell>
                    {/* <TableCell>{feedback.service_name}</TableCell> */}
                    <TableCell>{feedback.patient_name}</TableCell>
                    <TableCell>{feedback.nurse_name}</TableCell>

                    <TableCell>{feedback.feedback}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </div>
    </>
  );
};

export default Feedbacks;
