import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent } from '@mui/material';
import { Business, Info, SportsEsports } from '@mui/icons-material';

const InfrastructurePage = () => {
  const infrastructure = [
    {
      id: 1,
      name: 'Main Building',
      category: 'Educational',
      icon: <Business />,
      description: 'Spacious main building with 50+ classrooms, administrative offices, and resource centers designed for optimal learning environments.',
      image: '/main-building.jpg'
    },
    {
      id: 2,
      name: 'Science Block',
      category: 'Educational',
      icon: <Business />,
      description: 'Dedicated science wing with laboratories for physics, chemistry, biology and computer science, equipped with modern apparatus and safety features.',
      image: '/science-block.jpg'
    },
    {
      id: 3,
      name: 'Arts Wing',
      category: 'Creative',
      icon: <Info />,
      description: 'Specialized studios for visual arts, performing arts, music and dance with professional-grade equipment and materials.',
      image: '/arts-wing.jpg'
    },
    {
      id: 4,
      name: 'Administration Block',
      category: 'Administrative',
      icon: <Info />,
      description: 'Modern administrative offices with visitor reception, parent meeting rooms and staff areas designed for efficiency and hospitality.',
      image: '/admin-block.jpg'
    },
    {
      id: 5,
      name: 'Sports Facilities',
      category: 'Recreational',
      icon: <SportsEsports />,
      description: 'Outdoor sports fields including cricket, football, athletics track and basketball courts with professional coaching facilities.',
      image: '/sports-facilities.jpg'
    },
    {
      id: 6,
      name: 'Transport Hub',
      category: 'Logistical',
      icon: <Info />,
      description: 'Centralized transport coordination with GPS-tracked buses, route planning and parent tracking app integration.',
      image: '/transport-hub.jpg'
    }
  ];

  return (
    <Box sx={{ px: 2 }}>
      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Infrastructure
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          World-class facilities supporting comprehensive education
        </Typography>
      </Box>

      {/* Infrastructure Grid */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Grid container spacing={4}>
            {infrastructure.map((item) => (
              <Grid item xs={12} sm={6} md={2.5} key={item.id}>
                <Card className="card" sx={{ height: '100%', textAlign: 'left' }}>
                  <Box sx={{ height: 180, background: 'linear-gradient(135deg, #FF6600, #1976D2)' }} />
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      {item.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                      {item.name}
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'left' }}>
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default InfrastructurePage;