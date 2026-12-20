import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent, Avatar, Chip, Rating } from '@mui/material';
import { School, Favorite, SportsEsports, Star, CheckCircle } from '@mui/icons-material';
import Header from '../components/Header';

const HomePage = () => {
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/school-forest.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          textAlign: 'center',
          py: 15,
          minHeight: '80vh'
        }}
      >
        <Container>
          <Typography variant="h2" component="h1" fontWeight="bold" sx={{ mb: 2, fontFamily: 'Poppins' }}>
            RAYNOTT INTERNATIONAL SCHOOL
          </Typography>
          <Typography variant="h5" component="h2" sx={{ mb: 4, fontStyle: 'italic', fontFamily: 'Poppins' }}>
            "Where Knowledge Meets Innovation and Every Child Gets an Opportunity to Shine."
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              component={Link}
              to="/admissions"
              size="large"
              sx={{
                background: 'linear-gradient(135deg, #FF6600, #1976D2)',
                fontFamily: 'Poppins',
                fontWeight: 600,
                py: 1.5,
                px: 4,
                borderRadius: 28,
                '&:hover': { opacity: 0.9 }
              }}
            >
              Apply for Admission
            </Button>
            <Button
              variant="outlined"
              component={Link}
              to="/about"
              size="large"
              sx={{
                borderColor: 'white',
                color: 'white',
                fontFamily: 'Poppins',
                fontWeight: 600,
                py: 1.5,
                px: 4,
                borderRadius: 28,
                '&:hover': {
                  backgroundColor: 'white',
                  color: '#212121'
                }
              }}
            >
              Explore Our School
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Quick Stats */}
      <Box sx={{ bgcolor: 'white', py: 6 }}>
        <Container>
          <Grid container spacing={3} justifyContent="center">
            <Grid item xs={6} sm={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#FF6600', fontWeight: 700 }}>500+</Typography>
              <Typography variant="body2" sx={{ color: '#757575' }}>Students</Typography>
            </Grid>
            <Grid item xs={6} sm={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#1976D2', fontWeight: 700 }}>150+</Typography>
              <Typography variant="body2" sx={{ color: '#757575' }}>Teachers</Typography>
            </Grid>
            <Grid item xs={6} sm={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#4CAF50', fontWeight: 700 }}>98%</Typography>
              <Typography variant="body2" sx={{ color: '#757575' }}>Satisfaction</Typography>
            </Grid>
            <Grid item xs={6} sm={3} sx={{ textAlign: 'center' }}>
              <Typography variant="h2" sx={{ color: '#FF9800', fontWeight: 700 }}>50+</Typography>
              <Typography variant="body2" sx={{ color: '#757575' }}>Years Excellence</Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Why Choose Us */}
      <Box sx={{ py: 8, bgcolor: '#F5F7FA' }}>
        <Container>
          <Box className="section-title">
            <h2>Why Choose Our School?</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              {
                icon: <School size={40} />,
                title: 'Academic Excellence',
                description: 'Rigorous curriculum with individualized learning paths'
              },
              {
                icon: <Star size={40} />,
                title: 'Modern Infrastructure',
                description: 'State-of-the-art facilities and smart classrooms'
              },
              {
                icon: <Favorite size={40} />,
                title: 'Holistic Development',
                description: 'Focus on character building and emotional intelligence'
              },
              {
                icon: <SportsEsports size={40} />,
                title: 'Sports & Activities',
                description: 'Wide range of sports and extracurricular programs'
              }
            ].map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card className="card" sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent>
                    <Box sx={{ color: '#FF6600', mb: 2 }}>{item.icon}</Box>
                    <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575' }}>
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Academic Programs */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Box className="section-title">
            <h2>Our Academic Programmes</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { level: 'Pre-Primary', grades: 'Nursery - LKG', color: 'orange' },
              { level: 'Primary', grades: '1st - 5th', color: 'blue' },
              { level: 'Middle', grades: '6th - 8th', color: 'green' },
              { level: 'Secondary', grades: '9th - 10th', color: 'purple' },
              { level: 'Senior Secondary', grades: '11th - 12th', color: 'red' }
            ].map((program, index) => (
              <Grid item xs={12} sm={6} md={2.4} key={index}>
                <Card className="card" sx={{ textAlign: 'center', borderLeft: `4px solid ${(program.color === 'orange' ? '#FF6600' : program.color === 'blue' ? '#1976D2' : '#4CAF50')}` }}>
                  <CardContent>
                    <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 0.5 }}>
                      {program.level}
                    </Typography>
                    <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575', display: 'block' }}>
                      {program.grades}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Call to Action */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #FF6600, #1976D2)',
          color: 'white',
          textAlign: 'center',
          py: 8
        }}
      >
        <Container>
          <Typography variant="h4" component="h2" sx={{ mb: 2, fontFamily: 'Poppins' }}>
            Ready to Join Our Learning Community?
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, opacity: 0.9 }}>
            Begin your child's journey with us today
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              background: 'rgba(255, 255, 255, 0.95)',
              color: '#212121',
              fontFamily: 'Poppins',
              fontWeight: 600,
              py: 1.5,
              px: 4,
              borderRadius: 28,
              '&:hover': { backgroundColor: 'white' }
            }}
          >
            Apply Now - Admission Opening Soon
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;