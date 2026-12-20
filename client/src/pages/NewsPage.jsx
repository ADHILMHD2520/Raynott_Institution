import React from 'react';
import { PageHeader, Section, Cards } from '../components/Common';

const news = [
  { t: 'Admissions Open for 2027-28', d: 'Dec 15, 2026 - Registrations are open for Pre-Primary to Grade 12. Apply online or book a campus visit.' },
  { t: 'Annual Day Celebration', d: 'Dec 10, 2026 - Students presented music, dance and drama to a full auditorium.' },
  { t: 'Science Exhibition Winners', d: 'Nov 28, 2026 - Our students won first place in the regional science fair.' },
  { t: 'Winter Break Notice', d: 'Nov 20, 2026 - The school will remain closed for the winter break as per the academic calendar.' },
  { t: 'Parent-Teacher Meeting', d: 'Nov 12, 2026 - Progress discussions held for all classes.' },
  { t: 'New Robotics Lab Opened', d: 'Nov 1, 2026 - A new robotics and coding lab is now open for Grades 6 to 12.' }
];

const NewsPage = () => (
  <>
    <PageHeader title="News & Updates" subtitle="Circulars, announcements and school news" />
    <Section><Cards items={news} /></Section>
  </>
);
export default NewsPage;
