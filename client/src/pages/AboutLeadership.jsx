import React from 'react';
import { PageHeader, Section, Cards } from '../components/Common';
import { Typography } from '@mui/material';

const values = [
  { t: 'Integrity', d: 'We act with honesty and responsibility.' },
  { t: 'Excellence', d: 'We aim for the highest standards in learning.' },
  { t: 'Innovation', d: 'We use new ideas and technology to teach better.' },
  { t: 'Respect', d: 'We value every child, teacher and family.' }
];
const messages = [
  { t: "Chairman's Message", d: 'Our goal is to give every child the tools to lead with confidence and compassion.' },
  { t: "Director's Message", d: 'We combine strong academics with creativity, sport and service.' },
  { t: "Principal's Message", d: 'Education is about character, creativity and critical thinking that last a lifetime.' }
];
const team = [
  { t: 'Management Team', d: 'Chairman, Director and Administrative Officers guiding school policy.' },
  { t: 'School Leadership', d: 'Principal, Vice Principal and Section Heads managing daily academics.' },
  { t: 'Academic Coordinators', d: 'Subject and curriculum leads for each stage.' },
  { t: 'Student Council', d: 'Elected student leaders representing their peers.' }
];
const achievements = [
  { t: 'Regional Science Fair - 1st', d: 'Renewable energy project by Grade 9 students.' },
  { t: 'State Debate - Runner-up', d: 'Environmental sustainability category.' },
  { t: 'District Cultural Festival', d: 'First prize in classical dance.' },
  { t: 'Merit Scholarships', d: 'Multiple students recognised for academic excellence.' }
];

const AboutLeadership = () => (
  <>
    <PageHeader title="Values, Messages & Leadership" subtitle="The people and principles behind Raynott" />
    <Section title="Our Core Values"><Cards items={values} md={3} /></Section>
    <Section title="Our Philosophy" grey>
      <Typography align="center" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
        We believe every child learns differently. Our teaching blends activity-based, project-based and experiential learning so students build confidence, curiosity and independence.
      </Typography>
    </Section>
    <Section title="Messages"><Cards items={messages} /></Section>
    <Section title="Management & Leadership" grey><Cards items={team} md={3} /></Section>
    <Section title="Our Achievements"><Cards items={achievements} md={3} /></Section>
  </>
);
export default AboutLeadership;
