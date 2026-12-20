import React from 'react';
import { Grid, Box, Typography, Button, Card, CardContent, Rating } from '@mui/material';
import { Link } from 'react-router-dom';
import { Section, Cards, SimpleForm } from './Common';

const messages = [
  { t: "Chairman's Message", d: 'We are committed to giving every child a world-class education rooted in strong values.', to: '/about/leadership', cta: 'Read More' },
  { t: "Principal's Message", d: 'Education is about character, creativity and critical thinking that last a lifetime.', to: '/about/leadership', cta: 'Read More' }
];
const special = [
  { t: 'Smart Classrooms', d: 'Interactive boards and digital learning in every room.' },
  { t: 'Individual Attention', d: 'Low student-teacher ratio and remedial support.' },
  { t: 'GPS Transport', d: 'Safe, tracked buses with trained attendants.' },
  { t: 'Safe Campus', d: 'CCTV, trained staff and a medical infirmary.' },
  { t: 'Digital Parent Portal', d: 'Fees, results and circulars online.' },
  { t: 'Competitive Exam Coaching', d: 'Preparation for national and state-level exams.' }
];
const infra = [
  { t: 'Science & Computer Labs', d: 'Modern apparatus and programming resources.', to: '/facilities', cta: 'Explore' },
  { t: 'Library', d: '20,000+ books and a digital learning zone.', to: '/facilities', cta: 'Explore' },
  { t: 'Sports Complex', d: 'Indoor courts, gym and outdoor fields.', to: '/infrastructure', cta: 'Explore' },
  { t: 'Auditorium', d: '300-seat hall for events and performances.', to: '/infrastructure', cta: 'Explore' }
];
const beyond = [
  { t: 'Sports', d: 'Cricket, football, basketball, athletics and swimming.' },
  { t: 'Music & Dance', d: 'Choir, instruments and dance troupes.' },
  { t: 'Clubs', d: 'Debate, Model UN, robotics and science clubs.', to: '/student-life', cta: 'More' },
  { t: 'Field Trips', d: 'Experiential learning beyond the classroom.' }
];
const news = [
  { t: 'Admissions Open for 2027-28', d: 'Apply online or book a campus visit.', to: '/news', cta: 'Read' },
  { t: 'Annual Day Celebration', d: 'Cultural showcase of student talent.', to: '/events', cta: 'Details' },
  { t: 'Science Exhibition Winners', d: 'First place at the regional fair.', to: '/news', cta: 'Read' }
];
const achievements = [
  { t: 'Regional Science Fair - 1st', d: 'Renewable energy project.' },
  { t: 'State Debate - Runner-up', d: 'Environmental sustainability.' },
  { t: 'Cultural Festival - 1st', d: 'Classical dance category.' },
  { t: 'Merit Scholarships', d: 'Outstanding academic performance.' }
];
const testimonials = [
  { n: 'Meera K.', q: 'My daughter has grown in confidence since joining. The teachers truly care.' },
  { n: 'Rahul S.', q: 'Excellent facilities and a very responsive parent portal.' },
  { n: 'Anitha P.', q: 'Balanced focus on academics, sports and values.' }
];

const HomeExtras = () => (
  <>
    <Section title="Welcome to Raynott International School" grey>
      <Typography align="center" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', mb: 3 }}>
        Raynott International School is committed to quality education through innovative teaching, modern infrastructure and holistic development. We nurture confident, responsible, creative and independent learners.
      </Typography>
      <Box textAlign="center"><Button component={Link} to="/about" variant="contained">About Our School</Button></Box>
    </Section>

    <Section title="Messages from Leadership"><Cards items={messages} md={6} /></Section>
    <Section title="Our Special Features" grey><Cards items={special} /></Section>
    <Section title="Modern Infrastructure"><Cards items={infra} md={3} /></Section>
    <Section title="Beyond Classroom Learning" grey><Cards items={beyond} md={3} /></Section>
    <Section title="Latest News & Events"><Cards items={news} /></Section>
    <Section title="Student Achievements" grey><Cards items={achievements} md={3} /></Section>

    <Section title="Parent Testimonials">
      <Grid container spacing={3}>
        {testimonials.map((t) => (
          <Grid item xs={12} md={4} key={t.n}>
            <Card sx={{ height: '100%' }}><CardContent>
              <Rating value={5} readOnly size="small" />
              <Typography sx={{ my: 1, fontStyle: 'italic' }} color="text.secondary">"{t.q}"</Typography>
              <Typography sx={{ fontWeight: 600 }}>{t.n}</Typography>
            </CardContent></Card>
          </Grid>
        ))}
      </Grid>
    </Section>

    <Section title="Admission Enquiry" grey>
      <Grid container justifyContent="center">
        <Grid item xs={12} md={6}>
          <Card><CardContent>
            <SimpleForm
              submitLabel="Enquire Now"
              fields={[
                { name: 'parent', label: 'Parent Name', half: true },
                { name: 'student', label: 'Student Name', half: true },
                { name: 'phone', label: 'Phone', type: 'tel', half: true },
                { name: 'email', label: 'Email', type: 'email', half: true },
                { name: 'cls', label: 'Class', options: ['Pre-Primary', ...Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`)] },
                { name: 'msg', label: 'Message', rows: 3, required: false }
              ]}
            />
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>

    <Section title="School Gallery">
      <Grid container spacing={2}>
        {['Annual Day', 'Sports Day', 'Science Fair', 'Art Exhibition', 'Classroom', 'Music', 'Graduation', 'Campus'].map((g, i) => (
          <Grid item xs={6} md={3} key={g}>
            <Box sx={{ height: 140, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 600, background: i % 2 ? 'linear-gradient(135deg,#1976D2,#FF6600)' : 'linear-gradient(135deg,#FF6600,#1976D2)' }}>{g}</Box>
          </Grid>
        ))}
      </Grid>
      <Box textAlign="center" sx={{ mt: 3 }}><Button component={Link} to="/gallery" variant="outlined">View Full Gallery</Button></Box>
    </Section>

    <Section title="Contact Information" grey>
      <Typography align="center" color="text.secondary">
        +91 123 456 7890 | info@raynottschool.edu | 123 Education Street, School District, City - 400001
      </Typography>
      <Box textAlign="center" sx={{ mt: 2 }}><Button component={Link} to="/contact" variant="contained" color="secondary">Contact Us</Button></Box>
    </Section>
  </>
);

export default HomeExtras;
