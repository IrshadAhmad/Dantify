// src/app/admin/patients/create/page.tsx
'use client'; // Mark this as a Client Component

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createPatient, getInsurers, getUsers } from '../actions';
import { Patient } from '../../../../types';
import { Box, Typography, TextField, Button, FormControl, FormControlLabel, RadioGroup, Radio, Alert, Autocomplete, Checkbox } from '@mui/material';

export default function CreatePatientPage() {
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
    is_active: false,
  });
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<any[]>([]); // Assuming a generic type for user list
  const [insurers, setInsurers] = useState<any[]>([]); // Assuming a generic type for user list
  const [searchUserQuery, setUserSearchQuery] = useState("");
  const [searchInsurerQuery, setInsurerSearchQuery] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const users = await getUsers();
        console.log("Fetched Users:", users);
        setUsers(users);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    }
    fetchUsers();
  }, []);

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

  const handleSubmit = async () => {
    try {
      await createPatient(patient);
      router.push('/admin/patients');
    } catch (error) {
      setError('Failed to create patient');
    }
  };

  if (error) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
          <Typography variant="h4" gutterBottom>
            Error: {error}
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
        <Typography variant="h4" gutterBottom>
          Create New Patient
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
          options={users.length > 0 ? users : []}
          getOptionLabel={(option) => option.email || ""}
          inputValue={searchUserQuery}
          onInputChange={(event, newInputValueUser) => setUserSearchQuery(newInputValueUser)}
          onChange={(event, userValue) => {
            if (userValue) {
              setPatient({ ...patient, user_id: userValue.id });
            }
          }}
          renderInput={(params) => <TextField {...params} label="Search Users" margin="normal" fullWidth />}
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
        <FormControl fullWidth margin="normal">
          <FormControlLabel
            control={
              <Checkbox
                checked={patient.is_active}
                onChange={(e) => setPatient({ ...patient, is_active: e.target.checked })}
              />
            }
            label="Is Active Patient?"
          />
        </FormControl>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Create
          </Button>
          &nbsp;
          <Button variant="contained" color="secondary" onClick={() => router.push('/admin/patients')}>
            Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

