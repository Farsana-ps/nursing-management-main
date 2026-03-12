import React, { useEffect, useState } from 'react'; 
import { makeStyles } from '@material-ui/core/styles'; 
import { 
  Container, Grid, Paper, Typography, Button, AppBar, Toolbar, 
  IconButton, Box, Drawer, List, ListItem, ListItemIcon, 
  ListItemText, Avatar, Divider 
} from '@material-ui/core'; 
import { 
  PersonAdd as PersonAddIcon, 
  SupervisorAccount as SupervisorAccountIcon, 
  Assignment as AssignmentIcon, 
  Category as CategoryIcon, 
  AssignmentTurnedIn as AssignmentTurnedInIcon, 
  Feedback as FeedbackIcon, 
  ExitToApp as ExitToAppIcon, 
  Dashboard as DashboardIcon, 
  Settings as SettingsIcon 
} from '@material-ui/icons'; 
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';

const DRAWER_WIDTH = 280; 

const useStyles = makeStyles((theme) => ({ 
  root: { 
    display: 'flex', 
    background: '#f8fafc', 
    minHeight: '100vh', 
  }, 
  drawer: { 
    width: DRAWER_WIDTH, 
    flexShrink: 0, 
  }, 
  drawerPaper: { 
    width: DRAWER_WIDTH, 
    background: 'white', 
    border: 'none', 
    boxShadow: '2px 0 20px rgba(0,0,0,0.04)', 
  }, 
  content: { 
    flexGrow: 1, 
    padding: theme.spacing(3), 
    // marginLeft: DRAWER_WIDTH, 
  }, 
  logo: { 
    padding: theme.spacing(4), 
    textAlign: 'center', 
    borderBottom: '1px solid rgba(0,0,0,0.06)', 
  }, 
  profileSection: { 
    padding: theme.spacing(3), 
    display: 'flex', 
    alignItems: 'center', 
    gap: theme.spacing(2), 
  }, 
  menuItem: { 
    margin: theme.spacing(1, 2), 
    borderRadius: 12, 
    '&:hover': { 
      background: 'rgba(63, 168, 176, 0.08)', 
    }, 
  }, 
  activeMenuItem: { 
    background: 'rgba(63, 168, 176, 0.12)', 
    '&:hover': { 
      background: 'rgba(63, 168, 176, 0.16)', 
    }, 
  }, 
  statsGrid: { 
    marginBottom: theme.spacing(4), 
  }, 
  statCard: { 
    padding: theme.spacing(3), 
    borderRadius: 16, 
    background: 'white', 
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)', 
    transition: 'transform 0.2s ease', 
    '&:hover': { 
      transform: 'translateY(-4px)', 
    }, 
  }, 
  dashboardCard: { 
    padding: theme.spacing(3), 
    borderRadius: 16, 
    background: 'white', 
    height: '100%', 
    display: 'flex', 
    flexDirection: 'column', 
    transition: 'all 0.3s ease', 
    cursor: 'pointer', 
    border: '1px solid rgba(0,0,0,0.06)', 
    '&:hover': { 
      transform: 'translateY(-4px)', 
      boxShadow: '0 12px 24px rgba(0,0,0,0.06)', 
    }, 
  }, 
  cardIcon: { 
    width: 60, 
    height: 60, 
    borderRadius: 12, 
    background: 'linear-gradient(135deg, #3fa8b0, #2a8087)', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginBottom: theme.spacing(2), 
    '& svg': { 
      color: 'white', 
      fontSize: 28, 
    }, 
  }, 
  statsNumber: { 
    fontSize: '1.5rem', 
    fontWeight: 600, 
    color: '#3fa8b0', 
    marginBottom: theme.spacing(1), 
  }, 
  actionButton: { 
    marginTop: 'auto', 
    textTransform: 'none', 
    padding: '8px 16px', 
    borderRadius: 8, 
    background: 'rgba(63, 168, 176, 0.1)', 
    color: '#3fa8b0', 
    '&:hover': { 
      background: 'rgba(63, 168, 176, 0.2)', 
    }, 
  }, 
})); 

const AdminDashboard = () => { 
  const classes = useStyles(); 
  const navigate = useNavigate(); 
  const [stats, setStats] = useState(null);

  const fetchstats = async () => {
    try {
      const res = await axios.get("http://localhost:8081/api/get/dashboard-stats");
      setStats(res.data.stats);
      console.log(res.data.data);
      
    } catch (error) {
      console.log(error);
    }
  };

    useEffect(() => {
      fetchstats();
    }, []);

  // Logout function
  const handleLogout = () => {
    // Perform any logout logic (e.g., clearing session, tokens)
    // Redirect to login page
    navigate('/login');
  };

  return ( 
    <div className={classes.root}> 
      <Drawer 
        className={classes.drawer} 
        variant="permanent" 
        classes={{ 
          paper: classes.drawerPaper, 
        }} 
      > 
        <div className={classes.logo}> 
          <Typography variant="h5" style={{ fontWeight: 600, color: '#3fa8b0' }}> 
            Care Management 
          </Typography> 
        </div> 

        <div className={classes.profileSection}> 
          <Avatar style={{ width: 50, height: 50, background: '#3fa8b0' }}>A</Avatar> 
          <div> 
            <Typography variant="subtitle1" style={{ fontWeight: 600 }}> 
              Admin User 
            </Typography> 
            <Typography variant="body2" color="textSecondary"> 
              System Administrator 
            </Typography> 
          </div> 
        </div> 

        <Divider /> 

        <List> 
          {[ 
            { text: 'Dashboard', icon: <DashboardIcon />, path: '/AdminHome' }, 
            { text: 'Manage Nurses', icon: <SupervisorAccountIcon />, path: '/AdminNurses' }, 
            { text: 'Patients', icon: <PersonAddIcon />, path: '/AdminPatients' }, 
            { text: 'Service Requests', icon: <AssignmentTurnedInIcon />, path: '/AdminRequests' }, 
            { text: 'Categories', icon: <CategoryIcon />, path: '/AdminCategory' }, 
            { text: 'Feedback', icon: <FeedbackIcon />, path: '/AdminFeedbacks' }, 
          ].map((item) => ( 
            <ListItem 
              button 
              key={item.text} 
              className={classes.menuItem} 
              onClick={() => navigate(item.path)} 
            > 
              <ListItemIcon style={{ color: '#3fa8b0' }}>{item.icon}</ListItemIcon> 
              <ListItemText primary={item.text} /> 
            </ListItem> 
          ))} 

          {/* Logout Button */}
          <ListItem 
            button 
            key="Logout" 
            className={classes.menuItem} 
            onClick={handleLogout}
          > 
            <ListItemIcon style={{ color: '#f44336' }}>
              <ExitToAppIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem> 
        </List> 
      </Drawer> 

      <main className={classes.content}> 
        <Typography variant="h4" gutterBottom style={{ fontWeight: 600 }}> 
          Dashboard Overview 
        </Typography> 

        <Grid container spacing={3} className={classes.statsGrid}> 
          {[ 
{ label: 'Total Nurses', value: stats?.total_nurses ?? '...', trend: '+3 this month' },
{ label: 'Active Patients', value: stats?.active_patients ?? '...', trend: '+12 this week' },
{ label: 'Pending Requests', value: stats?.pending_requests ?? '...', trend: '4 urgent' },

          ].map((stat, index) => ( 
            <Grid item xs={12} sm={6} md={3} key={index}> 
              <Paper className={classes.statCard}> 
                <Typography color="textSecondary" gutterBottom> 
                  {stat.label} 
                </Typography> 
                <Typography variant="h4" style={{ fontWeight: 600, color: '#3fa8b0' }}> 
                  {stat.value} 
                </Typography> 
                <Typography variant="body2" color="textSecondary"> 
                  {stat.trend} 
                </Typography> 
              </Paper> 
            </Grid> 
          ))} 
        </Grid> 

        {/* The rest of the dashboard content */}
      </main> 
    </div> 
  ); 
};

export default AdminDashboard;
