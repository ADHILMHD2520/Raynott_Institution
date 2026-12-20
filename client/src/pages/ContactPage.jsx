import React from 'react';
import { PageHeader, Section, SimpleForm } from '../components/Common';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { Phone, Email, LocationOn, AccessTime } from '@mui/icons-material';

const info = [
  { icon: <Phone />, text: '+91 123 456 7890' },
  { icon: <Email />, text: 'info@raynottschool.edu' },
  { icon: <LocationOn />, text: '123 Education Street, School District, City - 400001' },
  { icon: <AccessTime />, text: 'Mon - Fri, 8:00 AM - 4:00 PM' }
];

const ContactPage = () => (
  <>
    <PageHeader title="Contact Us" subtitle="We would love to hear from you" />
    <Section>
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%', borderTop: '4px solid #FF6600' }}><CardContent>
            <Typography variant="h6" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 2 }}>Get in touch</Typography>
            {info.map((i) => (
              <Box key={i.text} sx={{ display: 'flex', gap: 1.5, mb: 2, color: 'text.secondary' }}>
                <Box sx={{ color: '#FF6600' }}>{i.icon}</Box>
                <Typography variant="body2">{i.text}</Typography>
              </Box>
            ))}
            <Box sx={{ height: 180, mt: 2, borderRadius: 2, bgcolor: '#E3F2FD', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#1976D2' }}>
              Map placeholder (embed Google Maps here)
            </Box>
          </CardContent></Card>
        </Grid>
        <Grid item xs={12} md={7}>
          <Card sx={{ borderTop: '4px solid #1976D2' }}><CardContent>
            <Typography variant="h6" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 2 }}>Send us a message</Typography>
            <SimpleForm
              submitLabel="Send Message"
              fields={[
                { name: 'name', label: 'Your Name', half: true },
                { name: 'email', label: 'Email', type: 'email', half: true },
                { name: 'phone', label: 'Phone', type: 'tel' },
                { name: 'message', label: 'Message', rows: 4 }
              ]}
            />
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>
  </>
);
export default ContactPage;
