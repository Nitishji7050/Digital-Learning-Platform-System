import React, { useEffect, useState } from 'react';
import Modal from '@mui/material/Modal';

import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  Grid,
  Card,
  CardContent,
  useTheme,
  useMediaQuery
} from '@mui/material';
import ReactPlayer from 'react-player';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [openVideoModal, setOpenVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const { user } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const getToken = () => localStorage.getItem('token');

  
  const handleWatchVideo = async (material) => {
    try {
      const res = await axios.get(`${API_URL}/api/courses/${course._id}/material/${material._id}/view`, {
        headers: { Authorization: `Bearer ${getToken()}` },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      setVideoUrl(url);
      setOpenVideoModal(true);
    } catch (error) {
      alert('Unable to stream video.');
    }
  };

  // Download PDF handler
  const handleDownloadPDF = async (material) => {
    try {
      const res = await axios.get(`${API_URL}/api/courses/${course._id}/material/${material._id}/view`, {
        headers: { Authorization: `Bearer ${getToken()}` },
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', material.title);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (error) {
      alert('Unable to download PDF.');
    }
  };

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/courses/${id}`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setCourse(response.data);
      if (response.data.videos && response.data.videos.length > 0) {
        setSelectedVideo(response.data.videos[0]);
      }
    } catch (error) {
      console.error('Error fetching course:', error);
    }
  };

  const handleEnrollNow = async () => {
    try {
      await axios.post(`${API_URL}/api/courses/${id}/enroll`, {}, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      alert('Enrolled successfully!');
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Enrollment failed');
    }
  };

  if (!course) return <div>Loading...</div>;

  return (
    <>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Typography variant="h4" gutterBottom>
                {course.title}
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {course.description}
              </Typography>
              {selectedVideo && (
                <Box sx={{ mt: 3 }}>
                  <ReactPlayer
                    url={selectedVideo.videoUrl}
                    controls
                    width="100%"
                    height={isMobile ? '220px' : '400px'}
                  />
                  <Typography variant="h6" sx={{ mt: 2 }}>
                    {selectedVideo.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedVideo.description}
                  </Typography>
                </Box>
              )}
            </Paper>

            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Course Materials
              </Typography>
              <List>
                {course.materials.map((material, index) => (
                  <ListItem key={index} sx={{ flexDirection: { xs: 'column', sm: 'row' }, alignItems: { xs: 'flex-start', sm: 'center' } }}>
                    <ListItemText
                      primary={material.title}
                      secondary={material.fileType}
                      sx={{ mb: { xs: 1, sm: 0 } }}
                    />
                    {material.fileType === 'video' ? (
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleWatchVideo(material)}
                        sx={{ minWidth: 120 }}
                      >
                        Watch
                      </Button>
                    ) : (
                      <Button
                        variant="outlined"
                        onClick={() => handleDownloadPDF(material)}
                        sx={{ minWidth: 120 }}
                      >
                        Download
                      </Button>
                    )}
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Course Videos
                </Typography>
                <List>
                  {course.videos.map((video, index) => (
                    <ListItem
                      key={index}
                      button
                      selected={selectedVideo === video}
                      onClick={() => setSelectedVideo(video)}
                    >
                      <ListItemText
                        primary={video.title}
                        secondary={`${Math.floor(video.duration / 60)} min`}
                      />
                    </ListItem>
                  ))}
                </List>
                {user && user.enrolledCourses && user.enrolledCourses.includes(course._id) ? (
                  <Button fullWidth variant="contained" sx={{ mt: 2 }} disabled>
                    Enrolled
                  </Button>
                ) : (
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ mt: 2 }}
                    onClick={handleEnrollNow}
                  >
                    Enroll Now - ${course.price}
                  </Button>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Video Modal - Outside loop, responsive */}
        <Modal open={openVideoModal} onClose={() => setOpenVideoModal(false)}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: { xs: '95%', sm: '90%', md: '80%' },
              maxWidth: '900px',
              bgcolor: 'background.paper',
              boxShadow: 24,
              p: { xs: 1, sm: 2 },
              borderRadius: 2,
              maxHeight: '90vh',
              overflow: 'auto'
            }}
            onContextMenu={e => e.preventDefault()}
          >
            <ReactPlayer
              url={videoUrl}
              controls
              playing
              width="100%"
              height={isMobile ? '250px' : '450px'}
              config={{ file: { attributes: { controlsList: 'nodownload' } } }}
            />
          </Box>
        </Modal>
      </Container>
    </>
  );
};

export default CourseDetail;
