import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent, Avatar } from '@mui/material';
import { School, Map, Person, TextFields, Note } from '@mui/icons-material';
import Header from '../components/Header';

const AboutPage = () => {
  return (
    <Box sx={{ px: 2 }}>

      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Discover Raynott International School
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          Where knowledge meets innovation
        </Typography>
      </Box>

      {/* Vision & Mission Section */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Grid container spacing={4}>
            {/* Vision */}
            <Grid item xs={12} md={6}>
              <Card className="card" sx={{ borderLeft: '4px solid #FF6600', height: '100%' }}>
                <CardMedia
                  sx={{ height: 180, backgroundImage: '/school-campus.jpg', borderRadius: [0, 12, 0, 12] }}
                  component="img"
                  alt="Vision"
                />
                <CardContent>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                    Vision
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', mb: 2 }}>
                    To create an inspiring educational environment where every student develops knowledge,
                    confidence, leadership and a passion for lifelong learning.
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', fontStyle: 'italic', color: '#FF6600' }}>
                    "<em>Inspiring Young Minds</em>"
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Mission */}
            <Grid item xs={12} md={6}>
              <Card className="card" sx={{ borderLeft: '4px solid #1976D2', height: '100%' }}>
                <CardMedia
                  sx={{ height: 180, backgroundImage: '/students-in-classroom.jpg', borderRadius: [0, 12, 0, 12] }}
                  component="img"
                  alt="Mission"
                />
                <CardContent>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                    Mission
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', mb: 2 }}>
                    To deliver meaningful education through academic excellence, innovation, character
                    development, technology and extracurricular opportunities.
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', fontStyle: 'italic', color: '#1976D2' }}>
                    "<em>Academic Excellence for Every Learner</em>"
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Our Story */}
      <Box sx={{ py: 8, bgcolor: '#F5F7FA' }}>
        <Container>
          <Box className="section-title">
            <h2>Our Story</h2>
          </Box>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card className="card" sx={{ height: '100%' }}>
                <CardMedia
                  sx={{ height: 300, backgroundImage: '/school-building.jpg', borderRadius: [12, 0, 12, 0] }}
                  component="img"
                  alt="Our School Building"
                />
                <CardContent>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                    Our History
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', mb: 2 }}>
                    Raynott International School was established with a vision to provide quality education
                    through innovative teaching methodologies, modern infrastructure and holistic development
                    programmes. We have been nurturing confident, responsible, creative and independent learners
                    who are prepared to meet the challenges of tomorrow.
                  </Typography>
                  <Button
                    variant="outlined"
                    sx={{
                      fontFamily: 'Poppins',
                      fontWeight: 600,
                      marginTop: 2,
                      borderRadius: 28
                    }}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card className="card" sx={{ height: '100%' }}>
                <CardMedia
                  sx={{ height: 300, backgroundImage: '/principal-interview.jpg', borderRadius: [12, 0, 12, 0] }}
                  component="img"
                  alt="Principal Message"
                />
                <CardContent>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                    Principal's Message
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', mb: 2 }}>
                    "Education is not just about acquiring knowledge; it's about developing character,
                    creativity and critical thinking skills that last a lifetime." - Principal Message
                  </Typography>
                  <Button
                    variant="outlined"
                    sx={{
                      fontFamily: 'Poppins',
                      fontWeight: 600,
                      marginTop: 2,
                      borderRadius: 28
                    }}
                  >
                    Read More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default AboutPage;