import React, { useEffect, useState } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  Button,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
  School,
  VideoLibrary,
  Quiz,
  Chat,
  Email,
  WhatsApp
} from '@mui/icons-material';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [stats, setStats] = useState({
    coursesEnrolled: 0,
    coursesCompleted: 0,
    examsTaken: 0,
    doubtsResolved: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/users/progress`);
      setStats({
        coursesEnrolled: response.data.overallStats.coursesEnrolled,
        coursesCompleted: response.data.overallStats.coursesCompleted,
        examsTaken: response.data.progress.reduce((acc, p) => acc + (p.examScores?.length || 0), 0),
        doubtsResolved: response.data.overallStats.doubtsActive || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const StatCard = ({ title, value, icon, gradient, onClick }) => (
    <Card 
      sx={{ 
        height: '100%', 
        cursor: onClick ? 'pointer' : 'default',
        background: gradient,
        color: 'white',
        boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
        borderRadius: '20px',
        transition: 'transform 0.3s ease, boxShadow 0.3s ease',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 6px 20px rgba(0,0,0,0.2)'
        }
      }} 
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2, gap: 1 }}>          <Box sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }}>
            {icon}
          </Box>
          <Typography variant={{ xs: 'body1', sm: 'h6' }} sx={{ wordBreak: 'break-word', fontWeight: 600 }}>
            {title}
          </Typography>
        </Box>
        <Typography variant={{ xs: 'h4', sm: 'h3' }} sx={{ fontWeight: 700, mb: 2 }}>
          {value}
        </Typography>
      </CardContent>
      {onClick && (
        <CardActions>
          <Button 
            size="small" 
            onClick={onClick}
            sx={{
              color: 'white',
              textTransform: 'uppercase',
              fontWeight: 700,
              fontSize: '0.75rem',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.2)' }
            }}
          >
            View Details
          </Button>
        </CardActions>
      )}
    </Card>
  );

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #81a4d7 0%, #80afcf 50%, #9a7aca 100%)',
      pb: 8
    }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 3, mb: 4, px: { xs: 1, sm: 2 } }}>
        <Typography variant={{ xs: 'h5', sm: 'h4' }} gutterBottom>
          Welcome, {user?.name}!
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 2 }}>
          {user?.role === 'student' && 'Track your learning progress and continue your journey.'}
          {user?.role === 'teacher' && 'Manage your courses and interact with students.'}
          {user?.role === 'admin' && 'Manage the entire learning platform.'}
        </Typography>

        <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Courses Enrolled"
              value={stats.coursesEnrolled}
              icon={<School sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }} />}
              gradient="linear-gradient(135deg, #17a2b8 0%, #20c997 100%)"
              onClick={() => navigate('/courses')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Courses Completed"
              value={stats.coursesCompleted}
              icon={<VideoLibrary sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }} />}
              gradient="linear-gradient(135deg, #ffc107 0%, #28a745 100%)"
              onClick={() => navigate('/courses?filter=completed')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Exams Taken"
              value={stats.examsTaken}
              icon={<Quiz sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }} />}
              gradient="linear-gradient(135deg, #ff9800 0%, #ff6f00 100%)"
              onClick={() => navigate('/exams')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Active Doubts"
              value={stats.doubtsResolved}
              icon={<Chat sx={{ fontSize: { xs: '2rem', sm: '2.5rem' } }} />}
              gradient="linear-gradient(135deg, #e91e63 0%, #8f18c2 100%)"
              onClick={() => navigate('/doubts')}
            />
          </Grid>
        </Grid>

        <Paper sx={{ p: { xs: 2, sm: 3 }, mt: 4, background: 'linear-gradient(135deg, #8484de 0%, #9874cd 100%)', borderRadius: '18px' }}>
          <Typography variant={{ xs: 'subtitle1', sm: 'h6' }} gutterBottom sx={{ fontWeight: 500, mb: 3 }} >
            Quick Actions
          </Typography>
          <Grid container spacing={{ xs: 1.5, sm: 2 }} sx={{ mt: 0.5 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                size={isMobile ? 'small' : 'medium'}
                onClick={() => navigate('/courses')}
                sx={{
                  background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                  color: 'white',
                  fontWeight: 700,
                  borderRadius: '20px',
                  textTransform: 'uppercase',
                  py: 1.5,
                  '&:hover': { background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)' }
                }}
              >
                Browse Courses
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                size={isMobile ? 'small' : 'medium'}
                onClick={() => navigate('/live-classes')}
                sx={{
                  background: 'linear-gradient(135deg, #43a047 0%, #2e7d32 100%)',
                  color: 'white',
                  fontWeight: 700,
                  borderRadius: '20px',
                  textTransform: 'uppercase',
                  py: 1.5,
                  '&:hover': { background: 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)' }
                }}
              >
                Join Live Class
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                size={isMobile ? 'small' : 'medium'}
                onClick={() => navigate('/ai-chatbot')}
                sx={{
                  background: 'linear-gradient(135deg, #f57c00 0%, #e65100 100%)',
                  color: 'white',
                  fontWeight: 700,
                  borderRadius: '20px',
                  textTransform: 'uppercase',
                  py: 1.5,
                  '&:hover': { background: 'linear-gradient(135deg, #e65100 0%, #bf360c 100%)' }
                }}
              >
                Ask AI Assistant
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Button
                fullWidth
                variant="contained"
                size={isMobile ? 'small' : 'medium'}
                onClick={() => navigate('/pdf-test')}
                sx={{
                  background: 'linear-gradient(135deg, #7e57c2 0%, #5e35b1 100%)',
                  color: 'white',
                  fontWeight: 700,
                  borderRadius: '20px',
                  textTransform: 'uppercase',
                  py: 1.5,
                  '&:hover': { background: 'linear-gradient(135deg, #5e35b1 0%, #4527a0 100%)' }
                }}
              >
                PDF Test Generator
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* Contact Admin Footer */}
      <Box sx={{ 
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        backgroundColor: '#f0f0f0', 
        borderTop: '1px solid #e0e0e0',
        p: { xs: 1, sm: 1.5 },
        zIndex: 10
      }}>
        <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'center', gap: { xs: 2, sm: 4 }, alignItems: 'center', flexWrap: 'wrap' }}>
          {/* Email */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <Email color="primary" sx={{ fontSize: '1.2rem' }} />
            <Typography
              component="a"
              href="mailto:nitishji7050@gmail.com"
              variant="caption"
              sx={{
                textDecoration: 'none',
                color: 'primary.main',
                fontWeight: 500,
                cursor: 'pointer',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              nitishji7050@gmail.com
            </Typography>
          </Box>

          {/* Divider */}
          <Box sx={{ width: '1px', height: '20px', backgroundColor: '#ccc', display: { xs: 'none', sm: 'block' } }} />

          {/* WhatsApp */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <WhatsApp sx={{ fontSize: '1.2rem', color: '#25D366' }} />
            <Typography
              component="a"
              href="https://wa.me/919472509542"
              target="_blank"
              rel="noopener noreferrer"
              variant="caption"
              sx={{
                textDecoration: 'none',
                color: '#25D366',
                fontWeight: 500,
                cursor: 'pointer',
                '&:hover': { textDecoration: 'underline' }
              }}
            >
              +91 9472509542
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Add bottom margin to prevent content overlap with fixed footer */}
      <Box sx={{ height: '60px' }} />
    </Box>
  );
};

export default Dashboard;
