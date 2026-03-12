import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Paper, Typography, Table, TableHead, TableBody, TableRow, TableCell, IconButton, Button } from '@material-ui/core';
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

const ViewJobs = () => {
  const classes = useStyles();
  const [jobs, setJobs] = useState([]);
  const [User,setUser ]= useState();

  useEffect(() => {
      const user = localStorage.getItem("user")
      const userDetails = JSON.parse(user)
      setUser(userDetails)
    fetchAllJobs();
  }, []);

  const fetchAllJobs = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get//getAllRequests");
      setJobs(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  console.log(jobs);

  const completeJob = async (requestId, nurseId) => {
    try {
      const res = await axios.put(`http://localhost:8081/api/update/updateRequest/${requestId}`, {
        nurse_id: User.id,
        reqStatus: 'completed',
        nurses_status: 'available',
      });
      alert("Completed");  
    } catch (error) {
      console.log(error);
      alert("Error completing work");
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
            <Typography variant="h5" className={classes.title}>View Jobs</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell style={{ fontWeight: "800" }}>ID</TableCell>
                  <TableCell style={{ fontWeight: "800" }}>Service</TableCell>
                  <TableCell style={{ fontWeight: "800" }}>Patient Name</TableCell>
                  {/* <TableCell style={{ fontWeight: "800" }}>Status</TableCell> */}
                  <TableCell style={{ fontWeight: "800" }}>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {User && jobs && jobs.filter((item)=> item.nurse_id ==User.id && item.status == "accepted").map((job, index) => (
                  <TableRow key={job.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{job.service_name}</TableCell>
                    <TableCell>{job.patient_name}</TableCell>
                    <TableCell>
  <Button variant='contained' color='secondary' onClick={() => completeJob(job.id)}>Completed</Button>
</TableCell>                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </div>
    </>
  );
};

export default ViewJobs;
