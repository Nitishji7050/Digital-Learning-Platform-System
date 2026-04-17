import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Badge,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  useTheme,
  useMediaQuery
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import EventNoteIcon from '@mui/icons-material/EventNote';
import ChatIcon from '@mui/icons-material/Chat';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, getUnreadCountByType, notifications, markNotificationAsRead } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDoubtsClick = async () => {
    if (!user) return;
    const unread = (notifications || []).filter(n => n.type === 'doubt' && !(n.readBy || []).includes(user._id));
    for (const n of unread) {
      await markNotificationAsRead(n._id);
    }
  };

  const handleCoursesClick = async () => {
    if (!user) return;
    const unread = (notifications || []).filter(n => n.type === 'material' && !(n.readBy || []).includes(user._id));
    for (const n of unread) {
      await markNotificationAsRead(n._id);
    }
  };

  const handleGenericTypeClick = async (type) => {
    if (!user) return;
    const unread = (notifications || []).filter(n => n.type === type && !(n.readBy || []).includes(user._id));
    for (const n of unread) {
      await markNotificationAsRead(n._id);
    }
  };

  const toggleMobile = (open) => () => setMobileOpen(open);

  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleClose();
  };

  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>
            LMS
          </Link>
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          {isMobile ? (
            <>
              <IconButton color="inherit" edge="start" onClick={toggleMobile(true)} aria-label="menu">
                <MenuIcon />
              </IconButton>
              <Drawer anchor="left" open={mobileOpen} onClose={toggleMobile(false)}>
                <Box sx={{ width: 250 }} role="presentation" onClick={toggleMobile(false)} onKeyDown={toggleMobile(false)}>
                  <List>
                    <ListItem disablePadding>
                      <ListItemButton component={Link} to="/courses" onClick={() => { handleCoursesClick(); }}>
                        <ListItemIcon><LibraryBooksIcon /></ListItemIcon>
                        <ListItemText primary={
                          <Badge badgeContent={getUnreadCountByType('material')} color="error">
                            Courses
                          </Badge>
                        } />
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton component={Link} to="/live-classes" onClick={() => { handleGenericTypeClick('live_class'); }}>
                        <ListItemIcon><LiveTvIcon /></ListItemIcon>
                        <ListItemText primary={<Badge badgeContent={getUnreadCountByType('live_class')} color="error">Live Classes</Badge>} />
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton component={Link} to="/doubts" onClick={() => { handleDoubtsClick(); }}>
                        <ListItemIcon><ChatIcon /></ListItemIcon>
                        <ListItemText primary={<Badge badgeContent={getUnreadCountByType('doubt')} color="error">Doubts</Badge>} />
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton component={Link} to="/exams" onClick={() => { handleGenericTypeClick('exam'); }}>
                        <ListItemIcon><EventNoteIcon /></ListItemIcon>
                        <ListItemText primary={<Badge badgeContent={getUnreadCountByType('exam')} color="error">Exams</Badge>} />
                      </ListItemButton>
                    </ListItem>
                    <ListItem disablePadding>
                      <ListItemButton component={Link} to="/ai-chatbot">
                        <ListItemIcon><HelpOutlineIcon /></ListItemIcon>
                        <ListItemText primary={<span>AI Chat</span>} />
                      </ListItemButton>
                    </ListItem>
                    {user?.role === 'teacher' && (
                      <>
                        <ListItem disablePadding>
                          <ListItemButton onClick={() => navigate('/teacher')}>
                            <ListItemText primary="Teacher Dashboard" />
                          </ListItemButton>
                        </ListItem>
                        <ListItem disablePadding>
                          <ListItemButton onClick={() => navigate('/teacher/exams')}>
                            <ListItemText primary="Manage Exams" />
                          </ListItemButton>
                        </ListItem>
                      </>
                    )}
                    {user?.role === 'admin' && (
                      <ListItem disablePadding>
                        <ListItemButton component={Link} to="/admin">
                          <ListItemText primary="Admin" />
                        </ListItemButton>
                      </ListItem>
                    )}
                  </List>
                </Box>
              </Drawer>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/courses" onClick={handleCoursesClick}>
                <Badge badgeContent={getUnreadCountByType('material')} color="error">
                  <span style={{ color: 'inherit' }}>Courses</span>
                </Badge>
              </Button>
              <Button color="inherit" component={Link} to="/live-classes">
                <Badge badgeContent={getUnreadCountByType('live_class')} color="error">
                  <span style={{ color: 'inherit' }}>Live Classes</span>
                </Badge>
              </Button>
              <Button color="inherit" component={Link} to="/doubts" onClick={handleDoubtsClick}>
                <Badge badgeContent={getUnreadCountByType('doubt')} color="error">
                  <span style={{ color: 'inherit' }}>Doubts</span>
                </Badge>
              </Button>
              <Button color="inherit" component={Link} to="/exams">
                <Badge badgeContent={getUnreadCountByType('exam')} color="error">
                  <span style={{ color: 'inherit' }}>Exams</span>
                </Badge>
              </Button>
              <Button color="inherit" component={Link} to="/ai-chatbot">
                AI Chat
              </Button>
              {user?.role === 'teacher' && (
                <>
                  <Button color="inherit" onClick={() => navigate('/teacher')}>
                    Teacher Dashboard
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/teacher/exams')}>
                    Manage Exams
                  </Button>
                  <Button color="inherit" onClick={() => navigate('/teacher/questions')}>
                    Question Bank
                  </Button>
                </>
              )}
              {user?.role === 'admin' && (
                <Button color="inherit" component={Link} to="/admin">
                  Admin
                </Button>
              )}
            </>
          )}

          <Avatar
            sx={{ cursor: 'pointer' }}
            onClick={handleMenu}
          >
            {user?.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem component={Link} to="/profile" onClick={handleClose}>
              Profile
            </MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
