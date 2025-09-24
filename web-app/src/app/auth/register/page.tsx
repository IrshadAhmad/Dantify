'use client'; // Mark this as a Client Component

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getInsurers, sendOTP } from './actions';
import { Insurer, Patient } from '../../../types';
import { Box, Typography, TextField, Button, FormControl, FormControlLabel, RadioGroup, Radio, Alert, Autocomplete } from '@mui/material';

export default function RegisterPatientPage() {
  const [patient, setPatient] = useState<Omit<Patient, 'id'>>({
    first_name: '',
    last_name: '',
    dob: new Date(),
    gender: '',
    address: '',
    city: '',
    country: '',
    phone: '',
    email: '',
    user_id: 0,
    insurer_id: 1,
    is_active: true,
  });
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [insurers, setInsurers] = useState<Insurer[]>([]);
  const [searchInsurerQuery, setInsurerSearchQuery] = useState("");

  useEffect(() => {
    async function fetchInsurers() {
      try {
        const insurers = await getInsurers();
        console.log("Fetched Insurers:", insurers);
        setInsurers(insurers);
      } catch (err) {
        console.error("Failed to fetch insurers", err);
      }
    }
    fetchInsurers();
  }, []);

  const handleSendOTP = async () => {
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (!patient.phone || !patient.email) {
      setError('Phone and email are required');
      return;
    }
    try {
      await sendOTP({ phone: patient.phone });
      router.push(`/register/verify-otp?phone=${patient.phone}&email=${patient.email}&password=${password}&first_name=${patient.first_name}&last_name=${patient.last_name}&dob=${patient.dob.toISOString()}&gender=${patient.gender}&address=${patient.address}&city=${patient.city}&country=${patient.country}&insurer_id=${patient.insurer_id}&is_active=${patient.is_active}`);
    } catch (error) {
      setError('Failed to send OTP: ' + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Register New Patient
        </Typography>
        <TextField
          label="First Name"
          value={patient.first_name}
          onChange={(e) => setPatient({ ...patient, first_name: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Last Name"
          value={patient.last_name}
          onChange={(e) => setPatient({ ...patient, last_name: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Date of Birth"
          type="date"
          value={patient.dob.toISOString().split('T')[0]}
          onChange={(e) => setPatient({ ...patient, dob: new Date(e.target.value) })}
          fullWidth
          margin="normal"
        />
        <FormControl fullWidth margin="normal">
          <Typography variant="h6" gutterBottom>
            Gender
          </Typography>
          <RadioGroup
            value={patient.gender}
            onChange={(e) => setPatient({ ...patient, gender: e.target.value })}
            row
          >
            <FormControlLabel value="Male" label="Male" control={<Radio />} />
            <FormControlLabel value="Female" label="Female" control={<Radio />} />
            <FormControlLabel value="Other" label="Other" control={<Radio />} />
            <FormControlLabel value="Unknown" label="Unknown" control={<Radio />} />
          </RadioGroup>
        </FormControl>
        <TextField
          label="Address"
          value={patient.address}
          onChange={(e) => setPatient({ ...patient, address: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="City"
          value={patient.city}
          onChange={(e) => setPatient({ ...patient, city: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Country"
          value={patient.country}
          onChange={(e) => setPatient({ ...patient, country: e.target.value })}
          fullWidth
          margin="normal"
        />
        <Autocomplete
          options={insurers.length > 0 ? insurers : []}
          getOptionLabel={(option) => option.name || ""}
          inputValue={searchInsurerQuery}
          onInputChange={(event, newInputValueInsurer) => setInsurerSearchQuery(newInputValueInsurer)}
          onChange={(event, insurerValue) => {
            if (insurerValue) {
              setPatient({ ...patient, insurer_id: insurerValue.id });
            }
          }}
          renderInput={(params) => <TextField {...params} label="Search Insurers" margin="normal" fullWidth />}
        />
        <TextField
          label="Email"
          value={patient.email}
          onChange={(e) => setPatient({ ...patient, email: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Phone"
          value={patient.phone}
          onChange={(e) => setPatient({ ...patient, phone: e.target.value })}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Confirm Password"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          fullWidth
          margin="normal"
        />
        {error && (
          <Alert severity="error" sx={{ marginTop: 2 }}>
            {error}
          </Alert>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
          <Button variant="contained" color="primary" onClick={handleSendOTP}>
            Send OTP
          </Button>
          &nbsp;
          <Button variant="contained" color="secondary" onClick={() => router.push('/clinic/patients')}>
            Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
}