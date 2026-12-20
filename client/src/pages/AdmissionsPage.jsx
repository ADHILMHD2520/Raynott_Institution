import React, { useState } from 'react';
import { Box, Container, Typography, Button, Grid, Card, CardMedia, CardContent, TextField, InputLabel, FormControl, InputAdornment, Select, MenuItem } from '@mui/material';
import { CalendarToday, Person, School, Check, Star } from '@mui/icons-material';
import AdmissionExtras from '../components/AdmissionExtras';

const AdmissionsPage = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    selectedClass: '',
    preferredLanguage: '',
    documents: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/v1/admissions/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.errors?.[0]?.msg || json.msg || 'Submission failed');
      alert(`Application submitted. Your application number is ${json.data.applicationNo}`);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Box sx={{ px: 2 }}>
      {/* <Header /> */}

      {/* Page Header */}
      <Box sx={{ padding: 4, bgcolor: '#F5F7FA', textAlign: 'center', marginBottom: 4 }}>
        <Typography variant="h1" component="h2" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Begin Your Child's Journey with Us!
        </Typography>
        <Typography variant="body2" sx={{ color: '#757575' }}>
          Give your child the opportunity to learn, grow and achieve excellence at Raynott International School.
        </Typography>
      </Box>

      {/* Admission Open Status */}
      <Box sx={{ py: 8, bgcolor: '#FF6600', color: 'white', textAlign: 'center', mb: 4 }}>
        <Typography variant="h5" component="h4" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>
          Admission Open for 2026-2027 Academic Year
        </Typography>
        <Typography variant="body2" sx={{ fontStyle: 'italic', opacity: 0.9, marginTop: 2 }}>
          Classes available: Pre-Primary to Grade 12
        </Typography>
      </Box>

      {/* Application Form */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Box className="section-title">
            <h2>Online Application Form</h2>
          </Box>
          <Grid container spacing={4}>
            {/* Left side - Form */}
            <Grid item xs={12} md={6}>
              <Card className="card" sx={{ height: 'auto', p: 3 }}>
                <form onSubmit={handleSubmit} noValidate>
                  <TextField
                    label="Student Name"
                    name="studentName"
                    fullWidth
                    variant="outlined"
                    sx={{ mb: 2 }}
                    InputLabelProps={{
                      style: { color: '#FF6600' }
                    }}
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Enter student's full name"
                  />
                  <TextField
                    label="Parent/Guardian Name"
                    name="parentName"
                    fullWidth
                    variant="outlined"
                    sx={{ mb: 2 }}
                    InputLabelProps={{
                      style: { color: '#FF6600' }
                    }}
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Enter parent/guardian's name"
                  />
                  <TextField
                    type="email"
                    label="Email Address"
                    name="email"
                    fullWidth
                    variant="outlined"
                    sx={{ mb: 2 }}
                    InputLabelProps={{
                      style: { color: '#FF6600' }
                    }}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="enter@email.com"
                  />
                  <TextField
                    type="tel"
                    label="Phone Number"
                    name="phone"
                    fullWidth
                    variant="outlined"
                    sx={{ mb: 2 }}
                    InputLabelProps={{
                      style: { color: '#FF6600' }
                    }}
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 12345 67890"
                  />
                  <Select
                    label="Select Class"
                    name="selectedClass"
                    fullWidth
                    variant="outlined"
                    sx={{ mb: 2 }}
                    InputLabelProps={{
                      style: { color: '#FF6600' }
                    }}
                    value={formData.selectedClass}
                    onChange={(e) => handleChange(e)}
                  >
                    <MenuItem value="">
                      <em>Select class</em>
                    </MenuItem>
                    <MenuItem value="Pre-Primary">Pre-Primary</MenuItem>
                    <MenuItem value="Grade 1">Grade 1</MenuItem>
                    <MenuItem value="Grade 2">Grade 2</MenuItem>
                    <MenuItem value="Grade 3">Grade 3</MenuItem>
                    <MenuItem value="Grade 4">Grade 4</MenuItem>
                    <MenuItem value="Grade 5">Grade 5</MenuItem>
                    <MenuItem value="Grade 6">Grade 6</MenuItem>
                    <MenuItem value="Grade 7">Grade 7</MenuItem>
                    <MenuItem value="Grade 8">Grade 8</MenuItem>
                    <MenuItem value="Grade 9">Grade 9</MenuItem>
                    <MenuItem value="Grade 10">Grade 10</MenuItem>
                    <MenuItem value="Grade 11">Grade 11</MenuItem>
                    <MenuItem value="Grade 12">Grade 12</MenuItem>
                  </Select>
                  <TextField
                    label="Preferred Language"
                    name="preferredLanguage"
                    fullWidth
                    variant="outlined"
                    sx={{ mb: 2 }}
                    InputLabelProps={{
                      style: { color: '#FF6600' }
                    }}
                    value={formData.preferredLanguage}
                    onChange={handleChange}
                    placeholder="e.g., English, Hindi, etc."
                  />
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      fontFamily: 'Poppins',
                      fontWeight: 600,
                      background: 'linear-gradient(135deg, #FF6600, #1976D2)',
                      borderRadius: 28,
                      width: '100%',
                      py: 1.5
                    }}
                  >
                    Submit Application
                  </Button>
                </form>
              </Card>
            </Grid>

            {/* Right side - Requirements */}
            <Grid item xs={12} md={6}>
              <Card className="card" sx={{ height: 'auto', p: 3 }}>
                <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 2 }}>
                  Required Documents
                </Typography>
                <Grid container spacing={3}>
                  {[1, 2, 3, 4].map((item) => (
                    <Grid item xs={12} key={item}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Check sx={{ color: '#4CAF50', mr: 2, fontSize: 18 }} />
                        <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575' }}>
                          {item === 1 ? 'Birth Certificate' : item === 2 ? 'Transfer Certificate' : item === 3 ? 'Medical Report' : 'Passport-sized Photograph'
                          }
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
                <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', marginTop: 2, fontSize: 12 }}>
                  * Additional documents may be required based on the selected class
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Admission Process */}
      <Box sx={{ py: 8, bgcolor: '#F5F7FA' }}>
        <Container>
          <Box className="section-title">
            <h2>Admission Process</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { step: 1, title: 'Submit Application', desc: 'Complete the online application form with all required details' },
              { step: 2, title: 'Document Verification', desc: 'Submit required documents for verification' },
              { step: 3, title: 'Interaction Session', desc: 'Attend a parent-student interaction with our counselors' },
              { step: 4, title: 'Fee Payment', desc: 'Pay the admission fee to confirm the seat' },
              { step: 5, title: 'Confirmation', desc: 'Receive admission confirmation and join us!' }
            ].map((step, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card className="card" sx={{ textAlign: 'center', p: 4, height: '100%' }}>
                  <Typography variant="h5" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 700, color: '#FF6600', mb: 2 }}>
                    {step.step}
                  </Typography>
                  <Box sx={{ width: 60, height: 60, margin: '0 auto', background: 'linear-gradient(135deg, #FF6600, #1976D2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {index + 1}
                  </Box>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center', mb: 2 }}>
                    {step.title}
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#757575', textAlign: 'center' }}>
                    {step.desc}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Eligibility Criteria */}
      <Box sx={{ py: 8 }}>
        <Container>
          <Box className="section-title">
            <h2>Eligibility Criteria</h2>
          </Box>
          <Grid container spacing={4}>
            {[
              { level: 'Pre-Primary', age: '3+ years', requirement: 'Birth certificate required' },
              { level: 'Grade 1', age: '6+ years', requirement: 'Previous school leaving certificate' },
              { level: 'Grade 6', age: '11+ years', requirement: 'Written interaction required' },
              { level: 'Grade 9', age: '14+ years', requirement: 'Previous 2 years report cards' },
              { level: 'Grade 11', age: '16+ years', requirement: 'Entrance examination & interview' }
            ].map((criteria, index) => (
              <Grid item xs={12} md={3} key={index}>
                <Card className="card" sx={{ textAlign: 'center', p: 3 }}>
                  <Typography variant="h6" component="h3" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>
                    {criteria.level}
                  </Typography>
                  <Typography variant="body2" sx={{ fontFamily: 'Roboto', color: '#757575', mb: 1 }}>
                    Age: {criteria.age}
                  </Typography>
                  <Typography variant="caption" sx={{ fontFamily: 'Roboto', color: '#FF6600' }}>
                    {criteria.requirement}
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

export default AdmissionsPage;