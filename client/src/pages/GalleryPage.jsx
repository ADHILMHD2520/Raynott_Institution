import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent } from '@mui/material';
import { Photo, Audiotrack, VideoLibrary, Palette } from '@mui/icons-material';

const GalleryPage = () => {
  const categories = [
    { name: 'School Events', icon: <Photo /> },
    { name: 'Sports', icon: <Audiotrack /> },
    { name: 'Arts & Culture', icon: <Palette /> },
    { name: 'Student Life', icon: <Photo /> }
  ];

  const galleryItems = [
    { id: 1, category: 'School Events', url: '/school-events/1.jpg', alt: 'Annual Day' },
    { id: 2, category: 'Sports', url: '/sports/2.jpg', alt: 'Cricket Match' },
    { id: 3, category: 'Arts & Culture', url: '/arts/3.jpg', alt: 'Art Exhibition' },
    { id: 4, category: 'School Events', url: '/school-events/4.jpg', alt: 'Sports Day' },
    { id: 5, category: 'Student Life', url: '/student-life/5.jpg', alt: 'Classroom' },
    { id: 6, category: 'Sports', url: '/sports/6.jpg', alt: 'Basketball' },
    { id: 7, category: 'Arts & Culture', url: '/arts/7.jpg', alt: 'Music Performance' },
    { id: 8, category: 'School Events', url: '/school-events/8.jpg', alt: 'Graduation' }
  ];

  return (
    <Box sx={{ px: 2 }}>
      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Gallery
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          Capturing moments of excellence
        </Typography>
      </Box>

      {/* Category Filters */}
      <Box sx={{ py: 4, textAlign: 'center', mb: 4 }}>
        <Grid container spacing={2} justifyContent="center">
          {categories.map((category) => (
            <Grid item xs="auto" key={category.name}>
              <Button
                variant="outlined"
                sx={{
                  fontFamily: 'Poppins',
                  margin: 2,
                  borderRadius: 20,
                  py: 8,
                  px: 16,
                  color: category.name === 'School Events' ? '#FF6600' : '#757575'
                }}
              >
                {category.name}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Gallery Grid */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Grid container spacing={4}>
            {galleryItems.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.id}>
                <Card className="card" sx={{ height: '100%', textAlign: 'center' }}>
                  <Box sx={{ height: 200, background: 'linear-gradient(135deg, #FF6600, #1976D2)' }} />
                  <CardContent>
                    <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', mb: 1 }}>
                      {item.category}
                    </Typography>
                    <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575' }}>
                      {item.alt}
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

export default GalleryPage;