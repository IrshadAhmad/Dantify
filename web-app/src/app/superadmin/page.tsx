'use client'; // Mark this as a client component

import { Box, Typography } from "@mui/material";
import ScrollToTop from "../../components/ScrollToTop";
import withAuth from "hocs/withAuth";

function SuperAdminDashboard() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4">Welcome to Super Admin Dashboard</Typography>
        <Typography variant="body1">Manage Clinics, Dentists, and Users efficiently.</Typography>
        <ScrollToTop />
      </Box>
    </Box>
  );
}

export default withAuth(SuperAdminDashboard);