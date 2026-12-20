import React from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent } from '@mui/material';
import { Book, Class, TrendingUp, School, Star, TextFields, Note } from '@mui/icons-material';
import Header from '../components/Header';

const AcademicProgram = ({ level, grades, color }) => {
  return (
    <Card className="card" sx={{ borderLeft: `4px solid ${color}`, height: '100%' }}>
      <CardMedia
        sx={{ height: 200, backgroundImage: `/academic-${level.toLowerCase()}.jpg`, borderRadius: [0, 12, 0, 12] }}
        component="img"
        alt={level}
      />
      <CardContent>
        <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
          {level}
        </Typography>
        <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575', display: 'block' }}>
          {grades}
        </Typography>
      </CardContent>
    </Card>
  );
};

const AcademicsPage = () => {
  return (
    <Box sx={{ px: 2 }}>
      {/* <Header /> */}

      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Academic Excellence for Every Learner
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          Comprehensive educational programmes for all age groups
        </Typography>
      </Box>

      {/* Academic Programmes */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Box className="section-title">
            <h2>Our Academic Programmes</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { level: 'Pre-Primary Education', grades: 'Nursery - LKG', color: '#FF6600' },
              { level: 'Primary Education', grades: '1st - 5th', color: '#1976D2' },
              { level: 'Middle School', grades: '6th - 8th', color: '#8BC34A' },
              { level: 'Secondary Education', grades: '9th - 10th', color: '#FFC107' },
              { level: 'Senior Secondary Education', grades: '11th - 12th', color: '#FF5722' }
            ].map((program, index) => (
              <Grid item xs={12} sm={6} md={2.4} key={index}>
                <AcademicProgram level={program.level} grades={program.grades} color={program.color} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Curriculum Features */}
      <Box sx={{ py: 8, bgcolor: '#F5F7FA' }}>
        <Container>
          <Box className="section-title">
            <h2>Curriculum Features</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { icon: <Book size={30} />, title: 'Curriculum Details', desc: 'Comprehensive curriculum aligned with international standards' },
              { icon: <Class size={30} />, title: 'Class-wise Syllabus', desc: 'Structured syllabus for each grade level' },
              { icon: <TrendingUp size={30} />, title: 'Subject-wise Learning', desc: 'Specialized teaching for each subject' },
              { icon: <School size={30} />, title: 'Academic Calendar', desc: 'Full-year academic schedule' }
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card className="card" sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ color: '#FF6600', fontSize: 30, mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1, textAlign: 'center' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center' }}>
                    {feature.desc}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Academic Features Section */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Box className="section-title">
            <h2>Academic Features</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { icon: <Book />, title: 'Individual Attention', desc: 'Low student-teacher ratio for personalized learning' },
              { icon: <TrendingUp />, title: 'Remedial Classes', desc: 'Targeted support for students needing extra help' },
              { icon: <Star />, title: 'Advanced Learning Programmes', desc: 'Enrichment opportunities for gifted students' },
              { icon: <School />, title: 'Competitive Exam Prep', desc: 'Coaching for various competitive examinations' },
              { icon: <TextFields />, title: 'Language Development', desc: 'Multi-language programmes and proficiency courses' },
              { icon: <Note />, title: 'Reading & Writing', desc: 'Comprehensive literacy programmes' }
            ].map((feature, index) => (
              <Grid item xs={12} sm={6} md={2} key={index}>
                <Card className="card" sx={{ textAlign: 'center', p: 3 }}>
                  <Box sx={{ color: '#FF6600', fontSize: 30, mb: 2 }}>{feature.icon}</Box>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1, textAlign: 'center' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center' }}>
                    {feature.desc}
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

export default AcademicsPage;