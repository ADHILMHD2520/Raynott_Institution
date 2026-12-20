import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent } from '@mui/material';

const EventsPage = () => {
  const events = [
    {
      id: 1,
      date: 'Oct 15, 2026',
      title: 'Annual Day Celebration',
      description: 'Grand cultural event showcasing student talents and achievements',
      category: 'Cultural',
      location: 'Auditorium',
      image: '/annual-day.jpg'
    },
    {
      id: 2,
      date: 'Oct 22, 2026',
      title: 'Science Fair',
      description: 'Innovative projects and experiments from students across grades',
      category: 'Academic',
      location: 'Science Block',
      image: '/science-fair.jpg'
    },
    {
      id: 3,
      date: 'Nov 5, 2026',
      title: 'Sports Day',
      description: 'Inter-house sports competitions and athletic events',
      category: 'Sports',
      location: 'Sports Complex',
      image: '/sports-day.jpg'
    },
    {
      id: 4,
      date: 'Nov 12, 2026',
      title: 'Parent-Teacher Meeting',
      description: 'Regular interaction between parents and faculty',
      category: 'Parent Engagement',
      location: 'Conference Hall',
      image: '/ptm.jpg'
    }
  ];

  return (
    <Box sx={{ px: 2 }}>
      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Activities & Events
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          Upcoming events and celebrations
        </Typography>
      </Box>

      {/* Upcoming Events */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Box className="section-title">
            <h2>Upcoming Events</h2>
          </Box>
          <Grid container spacing={4}>
            {events.map((event) => (
              <Grid item xs={12} sm={6} md={3} key={event.id}>
                <Card className="card" sx={{ height: '100%', textAlign: 'left' }}>
                  <Box sx={{ height: 200, background: 'linear-gradient(135deg, #FF6600, #1976D2)' }} />
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                      <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575' }}>
                        {event.date}
                      </Typography>
                      <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#FF6600', fontWeight: 600 }}>
                        {event.category}
                      </Typography>
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                      {event.title}
                    </Typography>
                    <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575' }}>
                      {event.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

        {/* Annual Calendar */}
      <Box sx={{ py: 8, bgcolor: '#F5F7FA' }}>
        <Container>
          <Box className="section-title">
            <h2>Academic Calendar</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { month: 'April', events: 'New Academic Session Begins' },
              { month: 'May', events: 'Investiture Ceremony' },
              { month: 'June', events: 'Annual Sports Meet' },
              { month: 'July', events: 'Inter-House Competitions' },
              { month: 'August', events: 'Independence Day Celebration' },
              { month: 'September', events: 'Science Exhibition' },
              { month: 'October', events: 'Annual Day' },
              { month: 'November', events: 'Cultural Festival' },
              { month: 'December', events: 'Christmas Celebration' },
              { month: 'January', events: 'Annual Day Rehearsals' },
              { month: 'February', events: 'Sports Day' },
              { month: 'March', events: 'Examinations & Results' }
            ].map((month, index) => (
              <Grid item xs={12} md={3} key={index}>
                <Card className="card" sx={{ p: 3, textAlign: 'center' }}>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1, color: '#FF6600' }}>
                    {month.month}
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575' }}>
                    {month.events}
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

export default EventsPage;