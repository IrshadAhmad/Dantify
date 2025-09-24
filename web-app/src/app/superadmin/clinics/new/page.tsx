// src/app/superadmin/clinics/create/page.tsx
'use client'; // Mark this as a Client Component

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClinic } from '../actions';
import { Clinic } from '../../../../types';
import { Box, Typography, TextField, Button, FormControl, FormControlLabel, Checkbox, Alert, InputAdornment, IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export default function CreateClinicPage() {
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [clinic, setClinic] = useState<Omit<Clinic, 'id'>>({
    name: '',
    address: '',
    city: '',
    country: '',
    phone: '',
    email: '',
    password: '',
    confirm_password: '',
    user_id: 0,
    is_active: true,
  });
  const router = useRouter();

  const handleSubmit = async () => {
    try {
      await createClinic(clinic);
      router.push('/superadmin/clinics');
    } catch (error) {
      console.error('Failed to create clinic:', error);
      setError('Failed to create clinic: ' + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Create New Clinic
        </Typography>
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
          label="Email"
          value={clinic.email}
          onChange={(e) => setClinic({ ...clinic, email: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Password"
          type={showPassword ? "text" : "password"}
          value={clinic.password}
          onChange={(e) => setClinic({ ...clinic, password: e.target.value })}
          fullWidth
          margin="normal"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          value={clinic.confirm_password}
          onChange={(e) => setClinic({ ...clinic, confirm_password: e.target.value })}
          fullWidth
          margin="normal"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        <TextField
          label="Phone"
          value={clinic.phone}
          onChange={(e) => setClinic({ ...clinic, phone: e.target.value })}
          fullWidth
          margin="normal"
        />
        <FormControl fullWidth margin="normal">
          <FormControlLabel
            control={
              <Checkbox
                checked={clinic.is_active}
                onChange={(e) => setClinic({ ...clinic, is_active: e.target.checked })}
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
          <Button variant="contained" color="secondary" onClick={() => router.push('/superadmin/clinics')}>
            Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
}