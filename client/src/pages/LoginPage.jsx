import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Card, CardContent, Typography } from '@mui/material';
import { PageHeader, SimpleForm } from '../components/Common';

const LoginPage = () => {
  const { role } = useParams();
  const label = (role || 'user').charAt(0).toUpperCase() + (role || 'user').slice(1);
  return (
    <>
      <PageHeader title={`${label} Login`} subtitle="Sign in to your Raynott portal" />
      <Container maxWidth="xs" sx={{ py: 8 }}>
        <Card><CardContent>
          <Typography sx={{ mb: 2 }} color="text.secondary">Enter your credentials</Typography>
          <SimpleForm
            submitLabel="Login"
            successMessage="Login request received. Portal integration is pending."
            fields={[
              { name: 'userId', label: 'User ID / Email' },
              { name: 'password', label: 'Password', type: 'password' }
            ]}
          />
        </CardContent></Card>
      </Container>
    </>
  );
};
export default LoginPage;
