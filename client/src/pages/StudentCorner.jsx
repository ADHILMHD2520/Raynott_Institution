import React from 'react';
import { PageHeader, Section, Cards } from '../components/Common';

const items = [
  { t: 'Student Login', d: 'Access your dashboard, results and study material.', to: '/login/student', cta: 'Login' },
  { t: 'Daily Timetable', d: 'Class-wise daily timetable for all grades.' },
  { t: 'Homework & Assignments', d: 'Subject-wise homework and submission deadlines.' },
  { t: 'Examination Schedule', d: 'Unit tests, terms and final exam dates.', to: '/events', cta: 'View Calendar' },
  { t: 'Digital Library', d: 'E-books, reference material and research databases.' },
  { t: 'Clubs & Activities', d: 'Join sports, arts, debate and science clubs.', to: '/student-life', cta: 'Explore' }
];

const StudentCorner = () => (
  <>
    <PageHeader title="Student Corner" subtitle="Learn, practise and stay on track" />
    <Section><Cards items={items} /></Section>
  </>
);
export default StudentCorner;
