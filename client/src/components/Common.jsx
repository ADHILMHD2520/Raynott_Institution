import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button, TextField, MenuItem, Alert } from '@mui/material';
import { Link } from 'react-router-dom';

export const PageHeader = ({ title, subtitle }) => (
  <Box sx={{ py: 6, px: 2, background: 'linear-gradient(135deg, #FF6600, #1976D2)', color: 'white', textAlign: 'center' }}>
    <Typography variant="h3" component="h1" sx={{ fontFamily: 'Poppins', fontWeight: 700 }}>{title}</Typography>
    {subtitle && <Typography sx={{ mt: 1, opacity: 0.9 }}>{subtitle}</Typography>}
  </Box>
);

export const SectionTitle = ({ children }) => (
  <Typography
    variant="h4" component="h2"
    sx={{
      fontFamily: 'Poppins', fontWeight: 700, textAlign: 'center', mb: 5,
      '&::after': { content: '""', display: 'block', width: 60, height: 4, bgcolor: '#FF6600', mx: 'auto', mt: 1, borderRadius: 2 }
    }}
  >
    {children}
  </Typography>
);

export const Section = ({ title, children, grey }) => (
  <Box sx={{ py: 8, bgcolor: grey ? '#F5F7FA' : 'white' }}>
    <Container>
      {title && <SectionTitle>{title}</SectionTitle>}
      {children}
    </Container>
  </Box>
);

// items: [{ t: title, d: description, to?: link, cta?: button label }]
export const Cards = ({ items, md = 4 }) => (
  <Grid container spacing={3}>
    {items.map((i, idx) => (
      <Grid item xs={12} sm={6} md={md} key={i.t}>
        <Card sx={{ height: '100%', borderTop: `4px solid ${idx % 2 ? '#1976D2' : '#FF6600'}` }}>
          <CardContent>
            <Typography variant="h6" sx={{ fontFamily: 'Poppins', fontWeight: 600, mb: 1 }}>{i.t}</Typography>
            <Typography variant="body2" color="text.secondary">{i.d}</Typography>
            {i.to && <Button component={Link} to={i.to} size="small" sx={{ mt: 2 }}>{i.cta || 'Open'}</Button>}
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
);

// fields: [{ name, label, type?, rows?, options?, half?, required? }]
export const SimpleForm = ({ fields, submitLabel = 'Submit', successMessage = 'Submitted successfully. We will contact you soon.' }) => {
  const [data, setData] = useState({});
  const [done, setDone] = useState(false);
  const change = (e) => setData({ ...data, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', data); // TODO: send to backend API
    setDone(true);
    setData({});
  };
  return (
    <Box component="form" onSubmit={submit}>
      <Grid container spacing={2}>
        {fields.map((f) => (
          <Grid item xs={12} sm={f.half ? 6 : 12} key={f.name}>
            <TextField
              fullWidth size="small" label={f.label} name={f.name}
              required={f.required !== false}
              type={f.type || 'text'}
              multiline={!!f.rows} rows={f.rows}
              select={!!f.options}
              value={data[f.name] || ''}
              onChange={change}
              InputLabelProps={f.type === 'date' ? { shrink: true } : undefined}
            >
              {f.options && f.options.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
            </TextField>
          </Grid>
        ))}
        <Grid item xs={12}>
          <Button type="submit" variant="contained" fullWidth>{submitLabel}</Button>
          {done && <Alert severity="success" sx={{ mt: 2 }}>{successMessage}</Alert>}
        </Grid>
      </Grid>
    </Box>
  );
};
