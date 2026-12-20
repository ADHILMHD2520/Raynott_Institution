import React from 'react';
import { PageHeader, Section, Cards, SimpleForm } from '../components/Common';
import { Grid, Card, CardContent } from '@mui/material';

const jobs = [
  { t: 'Primary Teacher', d: 'Grades 1-5 | B.Ed required | 2+ years experience' },
  { t: 'PGT - Mathematics', d: 'Grades 11-12 | M.Sc + B.Ed | 3+ years experience' },
  { t: 'Computer Science Teacher', d: 'Grades 6-12 | Python and web basics' },
  { t: 'Sports Coach', d: 'Cricket, football and athletics' },
  { t: 'Front Office Executive', d: 'Administration and parent communication' },
  { t: 'Transport Coordinator', d: 'Route planning and driver management' }
];

const CareersPage = () => (
  <>
    <PageHeader title="Careers" subtitle="Join the Raynott family" />
    <Section title="Current Openings"><Cards items={jobs} /></Section>
    <Section title="Apply Now" grey>
      <Grid container justifyContent="center">
        <Grid item xs={12} md={7}>
          <Card><CardContent>
            <SimpleForm
              submitLabel="Submit Application"
              successMessage="Application received. Our HR team will contact you."
              fields={[
                { name: 'name', label: 'Full Name', half: true },
                { name: 'email', label: 'Email', type: 'email', half: true },
                { name: 'phone', label: 'Phone', type: 'tel', half: true },
                { name: 'position', label: 'Position', half: true, options: jobs.map((j) => j.t) },
                { name: 'experience', label: 'Years of Experience', type: 'number', half: true },
                { name: 'qualification', label: 'Qualification', half: true },
                { name: 'resume', label: 'Resume link (Drive / LinkedIn)', required: false }
              ]}
            />
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>
  </>
);
export default CareersPage;
