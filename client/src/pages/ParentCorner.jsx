import React from 'react';
import { PageHeader, Section, Cards, SimpleForm } from '../components/Common';
import { Grid, Card, CardContent, Typography } from '@mui/material';

const items = [
  { t: 'Parent Login', d: 'View attendance, marks and announcements for your child.', to: '/login/parent', cta: 'Login' },
  { t: 'Pay Fees Online', d: 'Pay school, transport and activity fees securely.', to: '/pay-fees', cta: 'Pay Now' },
  { t: 'Circulars & Notices', d: 'Read the latest circulars from the school office.', to: '/news', cta: 'View' },
  { t: 'Academic Calendar', d: 'Plan around exams, holidays and events.', to: '/events', cta: 'View Calendar' },
  { t: 'Transport Tracking', d: 'Track GPS-enabled school buses and route timings.' },
  { t: 'Report Cards', d: 'Download term-wise progress reports after login.' }
];

const ParentCorner = () => (
  <>
    <PageHeader title="Parent Corner" subtitle="Everything parents need, in one place" />
    <Section><Cards items={items} /></Section>
    <Section title="Book a Parent-Teacher Meeting" grey>
      <Grid container justifyContent="center">
        <Grid item xs={12} md={6}>
          <Card><CardContent>
            <Typography sx={{ mb: 2 }} color="text.secondary">Request a meeting with your child's class teacher.</Typography>
            <SimpleForm
              submitLabel="Request Meeting"
              fields={[
                { name: 'parent', label: 'Parent Name', half: true },
                { name: 'student', label: "Student Name & Class", half: true },
                { name: 'date', label: 'Preferred Date', type: 'date' },
                { name: 'note', label: 'Topic to discuss', rows: 3, required: false }
              ]}
            />
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>
  </>
);
export default ParentCorner;
