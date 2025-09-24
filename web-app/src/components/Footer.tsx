"use client";
import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ textAlign: "center", py: 2, mt: 5, bgcolor: "background.default", borderTop: "1px solid #ddd" }}>
      <Typography variant="body2">
        © {new Date().getFullYear()} DPMS. All rights reserved. | <Link href="#">Disclaimer</Link> | <Link href="#">Privacy Policy</Link>
      </Typography>
    </Box>
  );
}
