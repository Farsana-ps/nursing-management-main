import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Paper, Typography, Button, Table, TableHead, TableBody, TableRow, TableCell, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, FormControl, InputLabel, Select, MenuItem } from '@material-ui/core';
import { ArrowBack } from '@material-ui/icons';
import axios from 'axios';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';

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
  button: {
    marginTop: theme.spacing(2),
    backgroundColor: '#3fa8b0',
    color: 'white',
    '&:hover': {
      backgroundColor: '#21777d',
    },
  },
  textField: {
    marginBottom: theme.spacing(2),
    width: '100%',
  },
}));

const ManageRequests = () => {
  const classes = useStyles();
  const [requests, setRequests] = useState([]);
  const [nurses, setNurses] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [newRequestData, setNewRequestData] = useState({
    service: '',
    patient_id: '',
  });

  useEffect(() => {
    fetchAllNurses();
    fetchAllRequests();
  }, []);

  const fetchAllRequests = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/getAllRequests");
      setRequests(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchAllNurses = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/getAllNurses");
      setNurses(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAssignWorker = async (requestId, nurseId) => {
    try {
      const res = await axios.put(`http://localhost:8081/api/update/updateRequest/${requestId}`, {
        nurse_id: nurseId,
        reqStatus: 'accepted',
        nurses_status: 'onwork',
      });
      const updatedRequests = requests.map(request => {
        if (request.id === requestId) {
          return { ...request, status: 'assigned', nurse_id: nurseId };
        }
        return request;
      });
      setRequests(updatedRequests);
      alert(res.data.message);  
    } catch (error) {
      console.log(error);
      alert("Error assigning worker");
    }
  };

  return (
    <>
      <Navbar />
      <div className={classes.root}>
        <IconButton component={Link} to="/AdminHome" color="inherit">
          <ArrowBack />
        </IconButton>
        <Container maxWidth="md">
          <Paper className={classes.paper}>
            <Typography variant="h5" className={classes.title}>Manage Requests</Typography>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell style={{fontWeight:"800"}}>ID</TableCell>
                  <TableCell style={{fontWeight:"800"}}>Requested Service</TableCell>
                  <TableCell style={{fontWeight:"800"}}>Patient Name</TableCell>
                  <TableCell style={{fontWeight:"800"}}>Status</TableCell>
                  <TableCell style={{fontWeight:"800"}}>Assigned Worker</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {requests && requests.map((request, index) => (
                  <TableRow key={request.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{request.service_name}</TableCell>
                    <TableCell>{request.patient_name}</TableCell>
                    <TableCell>{request.status}</TableCell>
                    <TableCell>
                      {request.status !== 'accepted' ? (
                        <FormControl variant="outlined" className={classes.textField}>
                          <InputLabel id="assign-worker-label">Assign Worker</InputLabel>
                          <Select
                            labelId="assign-worker-label"
                            value={newRequestData.assigned_nurse}
                            onChange={(e) => handleAssignWorker(request.id, e.target.value)}
                          >
                            {nurses && nurses.filter(nurse => nurse.category === request.service_name && nurse.status === "available").map(nurse => (
                              <MenuItem key={nurse.id} value={nurse.id}>{nurse.name}</MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      ) : (
                        <Typography style={{color:"green"}}>Assigned to {nurses.find(nurse => nurse.id === request.nurse_id)?.name}</Typography>
                      )}
                    </TableCell>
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

export default ManageRequests;
