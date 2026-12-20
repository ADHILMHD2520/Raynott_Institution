import React from 'react';
import { Box, Container, Typography, Button, IconButton, Grid, TextField } from '@mui/material';
import { Facebook, Twitter, LinkedIn, Instagram, YouTube, Phone, Email, LocationOn } from '@mui/icons-material';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#212121', color: '#ffffff', marginTop: 'auto' }}>
      <Container>
        <Box sx={{ py: 6 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #FF6600, #1976D2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2
                    }}
                  >
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>R</span>
                  </Box>
                  <Typography variant="h5" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
                    Raynott International School
                  </Typography>
                </Box>
                <Typography sx={{ fontFamily: 'Roboto', color: '#BDBDBD', mb: 2 }}>
                  Inspiring Young Minds. Building Global Leaders.<br />
                  Where Knowledge Meets Innovation and Every Child Gets an Opportunity to Shine.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <IconButton size="small" sx={{ color: '#BDBDBD', '&:hover': { color: '#FF6600' } }}>
                    <Facebook fontSize="small" />
                  </IconButton>
                  <IconButton size="small" sx={{ color: '#BDBDBD', '&:hover': { color: '#FF6600' } }}>
                    <Twitter fontSize="small" />
                  </IconButton>
                  <IconButton size="small" sx={{ color: '#BDBDBD', '&:hover': { color: '#FF6600' } }}>
                    <LinkedIn fontSize="small" />
                  </IconButton>
                  <IconButton size="small" sx={{ color: '#BDBDBD', '&:hover': { color: '#FF6600' } }}>
                    <Instagram fontSize="small" />
                  </IconButton>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={2}>
              <Typography variant="h6" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 3, color: '#FFFFFF' }}>
                Quick Links
              </Typography>
              {[
                'Home', 'About Us', 'Academics', 'Admissions', 'Infrastructure',
                'Facilities', 'Student Life', 'Events', 'Gallery', 'News'
              ].map((link) => (
                <Button
                  key={link}
                  variant="text"
                  onClick={() => {/* Handle navigation */}}
                  sx={{
                    color: '#BDBDBD',
                    textTransform: 'none',
                    justifyContent: 'flex-start',
                    p: 0.5,
                    '&:hover': { color: '#FF6600', backgroundColor: 'transparent' }
                  }}
                >
                  {link}
                </Button>
              ))}
            </Grid>

            <Grid item xs={12} md={3}>
              <Typography variant="h6" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 3, color: '#FFFFFF' }}>
                Contact Us
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Phone sx={{ fontSize: 18, mr: 1 }} />
                <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#BDBDBD' }}>
                  +91 123 456 7890
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Email sx={{ fontSize: 18, mr: 1 }} />
                <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#BDBDBD' }}>
                  info@raynottschool.edu
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
                <LocationOn sx={{ fontSize: 18, mr: 1, mt: 0.5 }} />
                <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#BDBDBD', mr: 2 }}>
                  123 Education Street, School District, City - 400001
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#BDBDBD' }}>
                Open: Mon - Fri, 8:00 AM - 4:00 PM
              </Typography>
            </Grid>

            <Grid item xs={12} md={3}>
              <Typography variant="h6" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 3, color: '#FFFFFF' }}>
                Newsletter
              </Typography>
              <Typography sx={{ fontFamily: 'Roboto', color: '#BDBDBD', mb: 2 }}>
                Subscribe to our newsletter for latest updates
              </Typography>
              <Box component="form" sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  size="small"
                  placeholder="Enter your email"
                  variant="outlined"
                  InputProps={{
                    style: { backgroundColor: '#424242', borderRadius: 4, color: '#FFFFFF' }
                  }}
                  InputLabelProps={{
                    style: { color: '#BDBDBD' }
                  }}
                />
                <Button
                  variant="contained"
                  sx={{
                    fontFamily: 'Poppins',
                    fontWeight: 600,
                    background: 'linear-gradient(135deg, #FF6600, #1976D2)',
                    '&:hover': { opacity: 0.9 },
                    borderRadius: 28
                  }}
                >
                  Subscribe
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Box sx={{ borderTop: '1px solid #424242', mt: 4, pt: 4 }}>
            <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#BDBDBD', textAlign: 'center' }}>
              © 2026 Raynott International School. All Rights Reserved. | Privacy Policy | Terms of Service | Disclaimer
            </Typography>
          </Box>
        </Box>
      </Container>
    </footer>
  );
};

export default Footer;