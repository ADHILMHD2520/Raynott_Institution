import React from 'react';
import { Container, Card, CardContent } from '@mui/material';
import { PageHeader, SimpleForm } from '../components/Common';

const PayFeesPage = () => (
  <>
    <PageHeader title="Pay Fees Online" subtitle="Quick and secure fee payment" />
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Card><CardContent>
        <SimpleForm
          submitLabel="Proceed to Pay"
          successMessage="Details received. Payment gateway integration is pending."
          fields={[
            { name: 'admissionNo', label: 'Admission Number', half: true },
            { name: 'student', label: 'Student Name', half: true },
            { name: 'feeType', label: 'Fee Type', options: ['Tuition Fee', 'Transport Fee', 'Activity Fee', 'Exam Fee'] },
            { name: 'amount', label: 'Amount (INR)', type: 'number' }
          ]}
        />
      </CardContent></Card>
    </Container>
  </>
);
export default PayFeesPage;
