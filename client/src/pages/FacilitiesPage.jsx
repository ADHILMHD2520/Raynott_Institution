import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent } from '@mui/material';
import { Business, Pool, LibraryBooks, SportsEsports, Park, FitnessCenter, Info, School } from '@mui/icons-material';
import Header from '../components/Header';

const FacilitiesPage = () => {
  const facilities = [
    {
      id: 1,
      name: 'Smart Classrooms',
      category: 'Academic',
      icon: <School />,
      description: 'Technology-enabled learning spaces with interactive smart boards, projectors and audio-visual aids. Each classroom is equipped with high-speed internet and modern teaching equipment to enhance the learning experience.',
      image: '/classroom.jpg'
    },
    {
      id: 2,
      name: 'Library & Learning Resource Centre',
      category: 'Academic',
      icon: <LibraryBooks />,
      description: 'A spacious library with over 20,000 books, digital resources, research databases, and study areas. Includes dedicated sections for different age groups, periodicals, and a digital learning zone with computers and tablets.',
      image: '/library.jpg'
    },
    {
      id: 3,
      name: 'Science & Computer Labs',
      category: 'Academic',
      icon: <Business />,
      description: 'Well-equipped physics, chemistry and biology laboratories with modern apparatus and safety equipment. Separate computer lab with latest software and programming resources for practical learning and innovation.',
      image: '/science-lab.jpg'
    },
    {
      id: 4,
      name: 'Sports Complex',
      category: 'Recreation',
      icon: <SportsEsports />,
      description: 'Multi-court indoor sports facility featuring basketball, volleyball, badminton and cricket nets. Includes a fully equipped gymnasium and training area for physical fitness and sports coaching.',
      image: '/sports-complex.jpg'
    },
    {
      id: 5,
      name: 'Auditorium',
      category: 'Performing Arts',
      icon: <Info />,
      description: '300-seat auditorium with state-of-the-art acoustics, lighting and audio systems. Hosts school assemblies, cultural events, guest lectures, competitions and performing arts presentations throughout the year.',
      image: '/auditorium.jpg'
    },
    {
      id: 6,
      name: 'Cafeteria',
      category: 'Recreation',
      icon: <FitnessCenter />,
      description: 'Hygiene-focused cafeteria offering nutritious meals, snacks and beverages. Separate dining areas for different age groups with healthy menu options prepared in accordance with food safety standards.',
      image: '/cafeteria.jpg'
    },
    {
      id: 7,
      name: 'Transport Services',
      category: 'Infrastructure',
      icon: <Info />,
      description: 'Well-maintained fleet of GPS-tracked school buses covering major routes. Professional drivers and attendants ensure student safety. Routes and schedules designed for convenience and punctuality.',
      image: '/transport.jpg'
    },
    {
      id: 8,
      name: 'Medical Infirmary',
      category: 'Health',
      icon: <Info />,
      description: 'Full-service infirmary with qualified nurse and first-aid equipment. Regular health check-ups, emergency care and medical records maintenance. Tie-up with nearby hospitals for emergency services.',
      image: '/medical.jpg'
    },
    {
      id: 9,
      name: 'Art & Creative Studios',
      category: 'Arts',
      icon: <Info />,
      description: 'Dedicated studios for visual arts, performing arts, music and dance. Equipped with professional-grade materials and instruments for creative expression and skill development in various art forms.',
      image: '/art-studio.jpg'
    },
    {
      id: 10,
      name: 'Outdoor Play Areas',
      category: 'Recreation',
      icon: <Info />,
      description: 'Secure outdoor play areas age-appropriate equipment, sports fields and Park spaces. Designed for physical development, social interaction and recreational activities in a safe, supervised environment.',
      image: '/play-area.jpg'
    }
  ];

  return (
    <Box sx={{ px: 2 }}>
      {/* <Header /> */}

      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Modern Infrastructure
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          World-class facilities for holistic development
        </Typography>
      </Box>

      {/* Facilities Grid */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Grid container spacing={4}>
            {facilities.map((facility) => (
              <Grid item xs={12} sm={6} md={4} key={facility.id}>
                <Card className="card" sx={{ height: '100%', textAlign: 'left' }}>
                  <CardMedia
                    sx={{ height: 200, backgroundImage: facility.image, borderRadius: [0, 12, 0, 12] }}
                    component="img"
                    alt={facility.name}
                  />
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      {facility.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                      {facility.name}
                    </Typography>
                    <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'left' }}>
                      {facility.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Infrastructure Highlights */}
      <Box sx={{ py: 8, bgcolor: '#F5F7FA' }}>
        <Container>
          <Box className="section-title">
            <h2>Infrastructure Highlights</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { icon: <Business />, title: '10+ Acres Campus', desc: 'Expansive green campus with modern architecture' },
              { icon: <Pool />, title: 'Swimming Pool', desc: 'Temperature-controlled swimming pool with coaching' },
              { icon: <Park />, title: 'Botanical Gardens', desc: 'Eco-friendly Park and environmental learning zone' },
              { icon: <FitnessCenter />, title: 'Wellness Center', desc: 'Yoga and meditation room for student well-being' }
            ].map((highlight, index) => (
              <Grid item xs={12} md={3} key={index}>
                <Card className="card" sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ color: '#FF6600', fontSize: 30, mb: 2 }}>{highlight.icon}</Box>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1, textAlign: 'center' }}>
                    {highlight.title}
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center' }}>
                    {highlight.desc}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default FacilitiesPage;