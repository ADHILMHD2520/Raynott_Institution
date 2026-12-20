import React from 'react';
import { Section, Cards } from './Common';

const items = [
  { t: 'Daily Timetable', d: 'Structured class-wise timetable for every grade.' },
  { t: 'Examination Schedules', d: 'Unit tests, term exams and finals published in advance.' },
  { t: 'Assessment Methodology', d: 'Continuous and comprehensive evaluation.' },
  { t: 'Homework & Assignments', d: 'Regular practice with timely feedback.' },
  { t: 'Digital Learning', d: 'Smart boards, e-content and online resources.' },
  { t: 'Activity-Based Education', d: 'Learning by doing in every subject.' },
  { t: 'Project-Based Learning', d: 'Real-world projects that build teamwork.' },
  { t: 'Experiential Learning', d: 'Labs, field visits and workshops.' },
  { t: 'Academic Progress Tracking', d: 'Term-wise reports and parent portal access.' },
  { t: 'Teacher-Student Interaction', d: 'Small groups, mentoring and open doubt sessions.' }
];

const AcademicExtras = () => (
  <Section title="Teaching & Assessment" grey>
    <Cards items={items} />
  </Section>
);
export default AcademicExtras;
