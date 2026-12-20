import React from 'react';
import {
  Grid, Card, CardContent, Typography, Button, Table, TableHead, TableRow, TableCell, TableBody,
  Accordion, AccordionSummary, AccordionDetails, TableContainer, Paper
} from '@mui/material';
import { ExpandMore } from '@mui/icons-material';
import { Section, Cards, SimpleForm } from './Common';

const fees = [
  ['Pre-Primary', '15,000', '3,000', '18,000'],
  ['Grade 1 - 5', '18,000', '3,500', '21,500'],
  ['Grade 6 - 8', '22,000', '4,000', '26,000'],
  ['Grade 9 - 10', '26,000', '4,500', '30,500'],
  ['Grade 11 - 12', '30,000', '5,000', '35,000']
];
const faqs = [
  ['What is the admission procedure?', 'Submit the online form, verify documents, attend the interaction session, pay the fee and receive confirmation.'],
  ['Which documents are required?', 'Birth certificate, transfer certificate, medical report and passport-size photograph.'],
  ['What is the age criteria?', 'Pre-Primary 3+, Grade 1 6+, Grade 6 11+, Grade 9 14+, Grade 11 16+ years.'],
  ['Can I visit the campus?', 'Yes. Use the Book a Campus Visit form below.'],
  ['How do I track my application?', 'Enter your application number in the Admission Status Tracking box below.']
];
const help = [
  { t: 'Admission Helpdesk', d: 'Call +91 123 456 7890 or email admissions@raynottschool.edu (Mon-Fri, 8 AM - 4 PM).' },
  { t: 'School Prospectus', d: 'Download the prospectus with curriculum, facilities and policies.', to: '/contact', cta: 'Request Prospectus' }
];

const AdmissionExtras = () => (
  <>
    <Section title="Fee Structure (Sample - update with actual fees)" grey>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {['Class', 'Tuition (INR/yr)', 'Other (INR/yr)', 'Total (INR/yr)'].map((h) => <TableCell key={h} sx={{ fontWeight: 700 }}>{h}</TableCell>)}
            </TableRow>
          </TableHead>
          <TableBody>
            {fees.map((r) => <TableRow key={r[0]}>{r.map((c, i) => <TableCell key={i}>{c}</TableCell>)}</TableRow>)}
          </TableBody>
        </Table>
      </TableContainer>
    </Section>

    <Section title="Prospectus & Helpdesk"><Cards items={help} md={6} /></Section>

    <Section title="Admission Status Tracking" grey>
      <Grid container justifyContent="center">
        <Grid item xs={12} md={5}>
          <Card><CardContent>
            <SimpleForm
              submitLabel="Check Status"
              successMessage="Status lookup will be available once the backend is connected."
              fields={[{ name: 'appNo', label: 'Application Number', half: false }, { name: 'phone', label: 'Registered Phone', type: 'tel' }]}
            />
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>

    <Section title="Book a Campus Visit / Appointment">
      <Grid container justifyContent="center">
        <Grid item xs={12} md={6}>
          <Card><CardContent>
            <SimpleForm
              submitLabel="Book Visit"
              successMessage="Visit request received. We will confirm by phone."
              fields={[
                { name: 'name', label: 'Parent Name', half: true },
                { name: 'phone', label: 'Phone', type: 'tel', half: true },
                { name: 'date', label: 'Preferred Date', type: 'date', half: true },
                { name: 'type', label: 'Type', options: ['Campus Visit', 'Appointment with Principal', 'Counsellor Meeting'], half: true }
              ]}
            />
          </CardContent></Card>
        </Grid>
      </Grid>
    </Section>

    <Section title="Admission FAQs" grey>
      {faqs.map(([q, a]) => (
        <Accordion key={q}>
          <AccordionSummary expandIcon={<ExpandMore />}><Typography sx={{ fontWeight: 600 }}>{q}</Typography></AccordionSummary>
          <AccordionDetails><Typography color="text.secondary">{a}</Typography></AccordionDetails>
        </Accordion>
      ))}
    </Section>
  </>
);
export default AdmissionExtras;
