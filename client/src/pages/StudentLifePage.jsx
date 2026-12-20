import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent } from '@mui/material';
import { School, SportsEsports, MusicNote, Palette, Star } from '@mui/icons-material';

const StudentLifePage = () => {
  return (
    <Box sx={{ px: 2 }}>
      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Student Life
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          A vibrant community where every student thrives
        </Typography>
      </Box>

      {/* Co-Curricular Activities */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Box className="section-title">
            <h2>Co-Curricular Activities</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { icon: <SportsEsports />, title: 'Sports', desc: 'Inter-school competitions, intramural sports and physical fitness programmes' },
              { icon: <MusicNote />, title: 'Music & Performing Arts', desc: 'Choir, instrument lessons, dance troupes and theatre groups' },
              { icon: <Palette />, title: 'Visual Arts', desc: 'Painting, sculpture, pottery and digital art workshops' },
              { icon: <Star />, title: 'Clubs & Societies', desc: 'Academic clubs, debate, Model UN and interest-based groups' }
            ].map((activity, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card className="card" sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ color: '#FF6600', fontSize: 30, mb: 2 }}>{activity.icon}</Box>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1, textAlign: 'center' }}>
                    {activity.title}
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center' }}>
                    {activity.desc}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Student Achievements */}
      <Box sx={{ py: 8, bgcolor: '#F5F7FA' }}>
        <Container>
          <Box className="section-title">
            <h2>Student Achievements</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              {
                rank: '1st',
                title: 'Inter-School Science Fair',
                description: 'Winner of regional science competition with innovative project on renewable energy'
              },
              {
                rank: '2nd',
                title: 'State-level Debate',
                description: 'Runner-up in state-level debate competition on environmental sustainability'
              },
              {
                rank: '3rd',
                title: 'Cultural Festival',
                description: 'First prize in classical dance category at district cultural festival'
              },
              {
                rank: 'Excellence',
                title: 'Academic Scholarship',
                description: 'Multiple students awarded merit scholarships for outstanding academic performance'
              }
            ].map((achievement, index) => (
              <Grid item xs={12} md={3} key={index}>
                <Card className="card" sx={{ textAlign: 'center', p: 3 }}>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1, color: '#FF6600' }}>
                    {achievement.rank}
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center', mb: 2 }}>
                    {achievement.title}
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center' }}>
                    {achievement.description}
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

export default StudentLifePage;