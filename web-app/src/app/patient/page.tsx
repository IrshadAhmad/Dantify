'use client'; // Mark this as a client component

import { Box, Container, Typography } from '@mui/material';
import withAuth from '../../hocs/withAuth';
import ScrollToTop from 'components/ScrollToTop';

function PatientDashboardPage() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Container>
          <Typography variant="h4">Welcome to Patient Dashboard</Typography>
          <Typography variant="body1">Verify appointments, follow-ups, billings, and paymnents efficiently.</Typography>
        </Container>
        <ScrollToTop />
      </Box>
    </Box>
  );
}

export default withAuth(PatientDashboardPage);