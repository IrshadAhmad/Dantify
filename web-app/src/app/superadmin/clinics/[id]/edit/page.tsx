// src/app/[id]/edit/page.tsx
'use client'; // Mark this as a Client Component

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getClinicById, updateClinic } from '../../actions';
import { Clinic } from '../../../../../types';
import { Box, Typography, TextField, Button, FormControl, FormControlLabel, Checkbox, Alert, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export default function EditClinicPage() {
  const { id } = useParams();
  const router = useRouter();
  const [clinic, setClinic] = useState<Clinic | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Fetch the clinic data by ID
  useEffect(() => {
    async function fetchClinic() {
      try {
        if (!id) return;
        const data = await getClinicById(Number(id));
        setClinic(data);
      } catch (err) {
        setError('Failed to fetch clinic details: ' + err);
      } finally {
        setLoading(false);
      }
    }
    fetchClinic();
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

  // If clinic is not found, show a message
  if (!clinic) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
          <Typography variant="h4" gutterBottom>
            Clinic not found
          </Typography>
        </Box>
      </Box>
    );
  }

  // Handle form submission
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!clinic) return;

    try {
      await updateClinic(clinic.id, clinic);
      router.push('/superadmin/clinics'); // Redirect to the clinics list page
    } catch (error) {
      console.error('Failed to update clinic:', error);
      setError('Failed to update clinic: ' + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Edit Clinic
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Name"
            value={clinic.name}
            onChange={(e) => setClinic({ ...clinic, name: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Address"
            value={clinic.address}
            onChange={(e) => setClinic({ ...clinic, address: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="City"
            value={clinic.city}
            onChange={(e) => setClinic({ ...clinic, city: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Country"
            value={clinic.country}
            onChange={(e) => setClinic({ ...clinic, country: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Phone"
            value={clinic.phone}
            onChange={(e) => setClinic({ ...clinic, phone: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Email"
            value={clinic.email}
            onChange={(e) => setClinic({ ...clinic, email: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            type={showPassword ? 'text' : 'password'}
            label="New Password"
            value={clinic.password}
            onChange={(e) => setClinic({ ...clinic, password: e.target.value })}
            fullWidth
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <TextField
            type={showConfirmPassword ? 'text' : 'password'}
            label="Confirm New Password"
            value={clinic.confirm_password}
            onChange={(e) => setClinic({ ...clinic, confirm_password: e.target.value })}
            fullWidth
            margin="normal"
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    edge="end"
                  >
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
          <FormControl fullWidth margin="normal">
            <FormControlLabel
              control={
                <Checkbox
                  checked={clinic.is_active}
                  onChange={(e) =>
                    setClinic({ ...clinic, is_active: e.target.checked })
                  }
                />
              }
              label="Is Active Clinic?"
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
            <Button variant="contained" color="secondary" onClick={() => router.push('/superadmin/clinics')}>
              Back
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
}