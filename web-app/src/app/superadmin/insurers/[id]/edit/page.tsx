// src/app/[id]/edit/page.tsx
'use client'; // Mark this as a Client Component

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getInsurerById, updateInsurer } from '../../actions';
import { Insurer } from '../../../../../types';
import { Box, Typography, TextField, Button, FormControl, FormControlLabel, Radio, Alert, Checkbox } from '@mui/material';

export default function EditInsurerPage() {
  const { id } = useParams();
  const router = useRouter();
  const [insurer, setInsurer] = useState<Insurer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch the insurer data by ID
  useEffect(() => {
    async function fetchInsurer() {
      try {
        if (!id) return;
        const data = await getInsurerById(Number(id));
        setInsurer(data);
      } catch (err) {
        setError('Failed to fetch insurer details: ' + err);
      } finally {
        setLoading(false);
      }
    }
    fetchInsurer();
  }, [id]);

  // If data is still loading, show a loading message
  if (loading) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
          <Typography variant="h4" gutterBottom>
            Loading...
          </Typography>
        </Box>
      </Box>
    );
  }

  // If insurer is not found, show a message
  if (!insurer) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
          <Typography variant="h4" gutterBottom>
            Insurer not found
          </Typography>
        </Box>
      </Box>
    );
  }

  // Handle form submission
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!insurer) return;

    try {
      await updateInsurer(insurer.id, insurer);
      router.push('/superadmin/insurers'); // Redirect to the insurers list page
    } catch (error) {
      console.error('Failed to update insurer:', error);
      setError('Failed to update insurer: ' + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Edit Insurer
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            value={insurer.name}
            onChange={(e) => setInsurer({ ...insurer, name: e.target.value })}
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
          <TextField
            label="Phone"
            value={insurer.phone}
            onChange={(e) => setInsurer({ ...insurer, phone: e.target.value })}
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
            <Button variant="contained" color="primary" type="submit">
              Save Changes
            </Button>
            &nbsp;
            <Button variant="contained" color="secondary" onClick={() => router.push('/superadmin/insurers')}>
              Back
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
}