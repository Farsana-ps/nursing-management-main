import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Paper, Typography, Button, TextField, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, FormControl, InputLabel, Select, MenuItem, Table, TableHead, TableBody, TableRow, TableCell } from '@material-ui/core';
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
  categoryRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing(1),
  },
  buttonContainer: {
    display: 'flex',
    alignItems: 'center',
  },
}));

const ManageNurses = () => {
  const classes = useStyles();
  const [categories, setCategories] = useState([]);
  const [Nurses, setNurses] = useState([]);
  const [add, setAdd] = useState(false);
  const [editIndex, setEditIndex] = useState(-1); // State to track the index being edited
  const [openDialog, setOpenDialog] = useState(false); // State for opening/closing the dialog
  const [newNurseData, setNewNurseData] = useState({
    id: '',
    name: '',
    email: '',
    phone_number: '',
    category: '',
    address: '',
    password:''
  });

  const fetchAllCategory = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/getAllCategory");
      setCategories(res.data.data);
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

  useEffect(() => {
    fetchAllCategory();
    fetchAllNurses();
  }, []);

  const handleEditNurses = async () => {
    const { name, email, phone_number, category, address, password } = newNurseData;
  
    if (!name || !email || !phone_number || !category || !address || !password) {
      alert("All fields are required!");
      return;
    }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
  
    const phoneRegex = /^[6-9][0-9]{9}$/;
    if (!phoneRegex.test(phone_number)) {
      alert("Phone number must be exactly 10 digits.");
      return;
    }
  
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }
  
    try {
      const res = await axios.put(`http://localhost:8081/api/update/UpdateNurses/${newNurseData.id}`, newNurseData);
      alert(res.data.message);
      setEditIndex(-1);
      fetchAllNurses();
      setOpenDialog(false);
    } catch (error) {
      alert("Error updating nurse.");
      console.error(error);
    }
  };
  

  const handleDeleteNurse = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8081/api/delete/deleteNurse/${id}`);
      alert(res.data.message);
      fetchAllNurses();
    } catch (error) {
      alert(error.message);
    }
  };
  const handleAddNurse = async () => {
    const { name, email, phone_number, category, address, password } = newNurseData;
  
    if (!name || !email || !phone_number || !category || !address || !password) {
      alert("All fields are required!");
      return;
    }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
  
    const phoneRegex = /^[6-9][0-9]{9}$/;
    if (!phoneRegex.test(phone_number)) {
      alert("Invalid Phone number ");
      return;
    }
  
    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }
  
    try {
      const res = await axios.post("http://localhost:8081/api/add/addNurses", newNurseData);
      alert(res.data.message);
      fetchAllNurses();
      setOpenDialog(false);
      setAdd(false);
    } catch (error) {
      alert("Error adding nurse.");
      console.error(error);
    }
  };
  

  const handleOpenDialog = (index) => {
    const selectedNurse = Nurses[index];
    setNewNurseData(selectedNurse);
    setEditIndex(index);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setAdd(false)
  };

  const handleNurseDataChange = (e) => {
    const { name, value } = e.target;
    setNewNurseData({ ...newNurseData, [name]: value });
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
            <Typography variant="h5" className={classes.title}>Manage Nurses</Typography>
            <Button variant="contained" color="primary" onClick={() => {setOpenDialog(true);setAdd(true)}} className={classes.button}>
              Add Nurse
            </Button>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Nurses && Nurses.map((nurse, index) => (
                  <TableRow key={nurse.id}>
                    <TableCell>{nurse.id}</TableCell>
                    <TableCell>{nurse.name}</TableCell>
                    <TableCell>{nurse.email}</TableCell>
                    <TableCell>{nurse.phone_number}</TableCell>
                    <TableCell>{nurse.category}</TableCell>
                    <TableCell>{nurse.address}</TableCell>
                    <TableCell>
                      <Button variant="outlined" color="primary" onClick={() => handleOpenDialog(index)}>
                        Edit
                      </Button>
                      <Button variant="outlined" color="secondary" onClick={() => handleDeleteNurse(nurse.id)}>Delete</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Container>
      </div>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Edit Nurse</DialogTitle>
        <DialogContent>
          <TextField
            variant="outlined"
            label="Name"
            name="name"
            value={newNurseData.name}
            onChange={handleNurseDataChange}
            className={classes.textField}
          />
          <TextField
            variant="outlined"
            label="Email"
            name="email"
            value={newNurseData.email}
            onChange={handleNurseDataChange}
            className={classes.textField}
          />
          <TextField
            variant="outlined"
            label="Phone"
            name="phone_number"
            value={newNurseData.phone_number}
            onChange={handleNurseDataChange}
            className={classes.textField}
          />
          <FormControl variant="outlined" className={classes.textField}>
            <InputLabel id="category-label">Category</InputLabel>
            <Select
              labelId="category-label"
              name="category"
              value={newNurseData.category}
              onChange={handleNurseDataChange}
              label="Category"
            >
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.name}>{category.name}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            variant="outlined"
            label="Address"
            name="address"
            value={newNurseData.address}
            onChange={handleNurseDataChange}
            className={classes.textField}
          />
          <TextField
            variant="outlined"
            label="Password"
            name="password"
            type='password'
            value={newNurseData.password}
            onChange={handleNurseDataChange}
            className={classes.textField}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Cancel
          </Button>
          {!add ? <Button onClick={handleEditNurses} color="primary">
            Save
          </Button> :
          <Button onClick={handleAddNurse} color="primary">
          Add
        </Button> }
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ManageNurses;
