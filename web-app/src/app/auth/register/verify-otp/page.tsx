'use client'; // Mark this as a Client Component

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { verifyOTP, registerPatient } from '../actions';
import { Box, Typography, TextField, Button, Alert } from '@mui/material';

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Extract patient details from query params
  const phone = searchParams.get('phone');
  const email = searchParams.get('email');
  const password = searchParams.get('password');
  const first_name = searchParams.get('first_name');
  const last_name = searchParams.get('last_name');
  const dob = searchParams.get('dob');
  const gender = searchParams.get('gender');
  const address = searchParams.get('address');
  const city = searchParams.get('city');
  const country = searchParams.get('country');
  const insurer_id = searchParams.get('insurer_id');
  const is_active = searchParams.get('is_active') === 'true';

  const handleVerifyOTP = async () => {
    if (!phone) {
      setError('Phone number is missing');
      return;
    }
    try {
      const response = await verifyOTP({ phone, otp });
      if (response.is_valid) {
        // Complete registration
        const patient = {
          first_name: first_name || '',
          last_name: last_name || '',
          dob: new Date(dob || ''),
          gender: gender || '',
          address: address || '',
          city: city || '',
          country: country || '',
          phone: phone || '',
          email: email || '',
          user_id: 0, // Set this as needed
          insurer_id: parseInt(insurer_id || '1'),
          is_active: is_active,
        };
        await registerPatient(patient);
        router.push('/clinic/patients');
      } else {
        setError('Invalid OTP');
      }
    } catch (error) {
      setError('Failed to verify OTP: ' + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Verify OTP
        </Typography>
        <TextField
          label="OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          fullWidth
          margin="normal"
        />
        {error && (
          <Alert severity="error" sx={{ marginTop: 2 }}>
            {error}
          </Alert>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
          <Button variant="contained" color="primary" onClick={handleVerifyOTP}>
            Verify OTP
          </Button>
        </Box>
      </Box>
    </Box>
  );
}