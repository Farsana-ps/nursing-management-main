import React, { useEffect, useState } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Container, Paper, Typography, Button, TextField, Grid, IconButton } from '@material-ui/core';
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

const ManageCategory = () => {
  const classes = useStyles();
  const [categoryName, setCategoryName] = useState('');
  const [categories, setCategories] = useState([]);
  const [editIndex, setEditIndex] = useState(-1); // State to track the index being edited

  const handleAddCategory = async (e) => {
    e.preventDefault();
  
    const trimmedName = categoryName.trim();
  
    if (!trimmedName) {
      alert("Category name cannot be empty.");
      return;
    }
  
    const isDuplicate = categories.some(cat => cat.name.toLowerCase() === trimmedName.toLowerCase());
    if (isDuplicate) {
      alert("This category already exists.");
      return;
    }
  
    try {
      const res = await axios.post("http://localhost:8081/api/add/addCategory", { name: trimmedName });
      alert(res.data.message);
      setCategoryName('');
      fetchAllCategory();
    } catch (error) {
      alert("Error adding category.");
      console.error(error);
    }
  };
  
  const fetchAllCategory = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/getAllCategory");
      setCategories(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllCategory();
  }, []);

  const handleEditCategory = async (index) => {
    const trimmedName = categories[index].name.trim();
  
    if (!trimmedName) {
      alert("Category name cannot be empty.");
      return;
    }
  
    const isDuplicate = categories.some(
      (cat, i) => i !== index && cat.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      alert("This category already exists.");
      return;
    }
  
    if (editIndex === index) {
      try {
        const res = await axios.put("http://localhost:8081/api/update/UpdateCategory", {
          name: trimmedName,
          id: categories[index].id,
        });
        alert(res.data.message);
        setEditIndex(-1);
        fetchAllCategory();
      } catch (error) {
        alert("Error updating category.");
        console.error(error);
      }
    } else {
      setEditIndex(index);
    }
  };
  

  const handleDeleteCategory = async(id) => {
    try {
        const res = await axios.delete(`http://localhost:8081/api/delete/deleteCategory/${id}`)
        alert(res.data.message)
    } catch (error) {
        alert(error)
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
            <Typography variant="h5" className={classes.title}>Manage Categories</Typography>
            <form className={classes.form} onSubmit={handleAddCategory}>
              <TextField
                className={classes.textField}
                variant="outlined"
                label="Category Name"
                required
                value={categoryName}
                onChange={e => setCategoryName(e.target.value)}
              />
              <Button
                type="submit"
                variant="contained"
                className={classes.button}
              >
                Add Category
              </Button>
            </form>
            <Typography variant="h6" className={classes.title}>Existing Categories</Typography>
            <Grid container spacing={2}>
              {categories.map((category, index) => (
                <Grid item xs={12} key={category.id}>
                  <Paper className={classes.categoryRow}>
                    <Typography variant="body1">{index + 1}</Typography>
                    {editIndex === index ? (
                      <TextField
                        variant="outlined"
                        label="Category Name"
                        required
                        value={category.name}
                        onChange={(e) => {
                          const newCategories = [...categories];
                          newCategories[index].name = e.target.value;
                          setCategories(newCategories);
                        }}
                      />
                    ) : (
                      <Typography variant="body1">{category.name}</Typography>
                    )}
                    <div className={classes.buttonContainer}>
                      <Button variant="outlined" color="primary" onClick={() => handleEditCategory(index)}>
                        {editIndex === index ? "Save" : "Edit"}
                      </Button>
                      <Button variant="outlined" color="secondary" onClick={()=>handleDeleteCategory(category.id)}>Delete</Button>
                    </div>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Container>
      </div>
    </>
  );
};

export default ManageCategory;
