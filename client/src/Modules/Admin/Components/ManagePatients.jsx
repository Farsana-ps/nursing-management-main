import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Paper, Typography, Button, TextField, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Table, TableHead, TableBody, TableRow, TableCell } from '@material-ui/core';
import Navbar from './Navbar';
import axios from 'axios';
import { ArrowBack } from '@material-ui/icons';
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
  form: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  textField: {
    marginBottom: theme.spacing(2),
    width: '100%',
  },
  button: {
    marginTop: theme.spacing(2),
    backgroundColor: '#3fa8b0',
    color: 'white',
    '&:hover': {
      backgroundColor: '#21777d',
    },
  },
}));

const ManagePatients = () => {
  const classes = useStyles();
  const [patients, setPatients] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editIndex, setEditIndex] = useState(-1);
  const [newPatientData, setNewPatientData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });

  const fetchAllPatients = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/getAllPatients");
      setPatients(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllPatients();
  }, []);

  const handleAddPatient = async () => {
    // Basic validations
    const { name, email, phone, address } = newPatientData;
  
    // Check empty fields
    if (!name || !email || !phone || !address) {
      alert("All fields are required!");
      return;
    }
  
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
  
  
    // Validate phone number format (10 digits)
    const phoneRegex = /^[6-9][0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
      alert("Phone number must be 10 digits.");
      return;
    }
  
    try {
      const res = await axios.post("http://localhost:8081/api/add/addPatients", newPatientData);
      alert(res.data.message);
      setOpenDialog(false);
      setNewPatientData({ name: '', email: '', phone: '', address: '' }); // clear form
      fetchAllPatients();
    } catch (error) {
      console.error("Error adding patient:", error);
      alert("Failed to add patient.");
    }
  };
  

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    const patient = patients[index];
    setNewPatientData({ ...patient });
  };

  const handleSave = async () => {
    const { name, email, phone, address } = newPatientData;
  
    // Validate required fields
    if (!name || !email || !phone || !address) {
      alert("All fields are required!");
      return;
    }
  
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
  
    // Validate phone number format (10 digits)
    const phoneRegex = /^[6-9][0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
      alert("Phone number must be 10 digits.");
      return;
    }
  
    try {
      const res = await axios.put(`http://localhost:8081/api/update/updatePatient/${newPatientData.id}`, newPatientData);
      alert(res.data.message);
      setEditIndex(-1);
      fetchAllPatients();
    } catch (error) {
      console.error("Error updating patient:", error);
      alert("Failed to update patient.");
    }
  };
  

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewPatientData({ ...newPatientData, [name]: value });
  };

  const handleDeletePatient = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8081/api/delete/deletePatient/${id}`);
      alert(res.data.message);
      fetchAllPatients()
    } catch (error) {
      alert(error.message);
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
            <Typography variant="h5" className={classes.title}>Manage Patients</Typography>
            <Button variant="contained" color="primary" onClick={handleOpenDialog} className={classes.button}>
              Add Patient
            </Button>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>#</TableCell>
                  <TableCell>Reg.No</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {patients && patients.map((patient, index) => (
                  <TableRow key={patient.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{patient.reg_no}</TableCell>
                    <TableCell>{editIndex === index ? <TextField name="name" value={newPatientData.name} onChange={handleInputChange} /> : patient.name}</TableCell>
                    <TableCell>{editIndex === index ? <TextField name="email" value={newPatientData.email} onChange={handleInputChange} /> : patient.email}</TableCell>
                    <TableCell>{editIndex === index ? <TextField name="phone" value={newPatientData.phone} onChange={handleInputChange} /> : patient.phone}</TableCell>
                    <TableCell>{editIndex === index ? <TextField name="address" value={newPatientData.address} onChange={handleInputChange} /> : patient.address}</TableCell>
                    <TableCell>
                      {editIndex === index ? (
                        <Button variant="outlined" color="primary" onClick={handleSave}>Save</Button>
                      ) : (
                        <Button variant="outlined" color="primary" onClick={() => handleEdit(index)}>Edit</Button>
                      )}
                        <Button variant="outlined" color="secondary" onClick={() => handleDeletePatient(patient.id)}>Delete</Button>

                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </div>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Add New Patient</DialogTitle>
        <DialogContent>
          <TextField
            variant="outlined"
            label="Name"
            name="name"
            value={newPatientData.name}
            onChange={handleInputChange}
            className={classes.textField}
          />
          <TextField
            variant="outlined"
            label="Email"
            name="email"
            value={newPatientData.email}
            onChange={handleInputChange}
            className={classes.textField}
          />
          <TextField
            variant="outlined"
            label="Phone"
            name="phone"
            value={newPatientData.phone}
            onChange={handleInputChange}
            className={classes.textField}
          />
          <TextField
            variant="outlined"
            label="Address"
            name="address"
            value={newPatientData.address}
            onChange={handleInputChange}
            className={classes.textField}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Cancel
          </Button>
          <Button onClick={handleAddPatient} color="primary">
            Add Patient
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ManagePatients;
