'use client'; // Mark this as a client component

import { Box, Container, Typography } from '@mui/material';
import withAuth from '../../hocs/withAuth';
import ScrollToTop from 'components/ScrollToTop';

const AdminDashboardPage = () => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
        <Container>
          <Typography variant="h4">Welcome to Admin Dashboard</Typography>
          <Typography variant="body1">Manage dentists, appointments, and follow-ups efficiently.</Typography>
        </Container>
        <ScrollToTop />
      </Box>
    </Box>
  );
};

export default withAuth(AdminDashboardPage);
