// src/app/superadmin/insurers/create/page.tsx
'use client'; // Mark this as a Client Component

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createInsurer } from '../actions';
import { Insurer } from '../../../../types';
import { Box, Typography, TextField, Button, FormControl, Alert, FormControlLabel, Checkbox } from '@mui/material';

export default function CreateInsurerPage() {
  const [error, setError] = useState<string | null>(null);
  const [insurer, setInsurer] = useState<Omit<Insurer, 'id'>>({
    name: '',
    address: '',
    city: '',
    country: '',
    phone: '',
    email: '',
    is_active: true,
  });
  const router = useRouter();

  const handleSubmit = async () => {
    try {
      await createInsurer(insurer);
      router.push('/superadmin/insurers');
    } catch (error) {
      console.error('Failed to create insurer:', error);
      setError('Failed to create insurer: ' + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Create New Insurer
        </Typography>
        <TextField
          label="Name"
          value={insurer.name}
          onChange={(e) => setInsurer({ ...insurer, name: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Email"
          value={insurer.email}
          onChange={(e) => setInsurer({ ...insurer, email: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Phone"
          value={insurer.phone}
          onChange={(e) => setInsurer({ ...insurer, phone: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Address"
          value={insurer.address}
          onChange={(e) => setInsurer({ ...insurer, address: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="City"
          value={insurer.city}
          onChange={(e) => setInsurer({ ...insurer, city: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Country"
          value={insurer.country}
          onChange={(e) => setInsurer({ ...insurer, country: e.target.value })}
          fullWidth
          margin="normal"
        />
        <FormControl fullWidth margin="normal">
          <FormControlLabel
            control={
              <Checkbox
                checked={insurer.is_active}
                onChange={(e) => setInsurer({ ...insurer, is_active: e.target.checked })}
              />
            }
            label="Is Active User?"
          />
        </FormControl>
        {error && (
          <Alert severity="error" sx={{ marginTop: 2 }}>
            {error}
          </Alert>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Create
          </Button>
          &nbsp;
          <Button variant="contained" color="secondary" onClick={() => router.push('/superadmin/insurers')}>
            Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
}