'use client'; // Mark this as a Client Component

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getUserById, updateUser } from '../../actions';
import { User } from '../../../../../types';
import { Box, Typography, TextField, Button, FormControl, FormControlLabel, Checkbox, IconButton, InputAdornment, RadioGroup, FormLabel, FormControl as MuiFormControl, Radio, Alert } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

export default function EditUserPage() {
  const [user, setUser] = useState<Omit<User, 'id'>>({
    phone: '',
    email: '',
    password: '',
    confirm_password: '',
    role_id: 4,
    is_active: true,
  });
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(true); // Initialize loading as true
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Fetch user data on mount
  useEffect(() => {
    async function fetchUser() {
      try {
        if (!id) return;
        const data = await getUserById(Number(id));
        setUser({ ...data, password: '', confirm_password: '' }); // Reset passwords
      } catch (err) {
        setError('Failed to fetch user details: ' + err);
      } finally {
        setLoading(false); // Set loading to false after fetch completes
      }
    }
    fetchUser();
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

  // If user is not found, show a message
  if (!user) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column" }}>
        <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
          <Typography variant="h4" gutterBottom>
            User not found
          </Typography>
        </Box>
      </Box>
    );
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (user.password && user.password !== user.confirm_password) {
      setError('Password and confirm password must be the same');
      return;
    }

    try {
      const payload: Partial<User> = { ...user };

      // Remove password fields if they are empty (so they don't get updated)
      if (!user.password) {
        delete payload.password;
        delete payload.confirm_password;
      }

      await updateUser(Number(id), payload);
      router.push('/superadmin/users');
    } catch (error) {
      console.error('Failed to update user:', error);
      setError('Failed to update user: ' + error);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Edit User
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Phone"
            value={user.phone}
            onChange={(e) => setUser({ ...user, phone: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            type={showPassword ? 'text' : 'password'}
            label="New Password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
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
            value={user.confirm_password}
            onChange={(e) => setUser({ ...user, confirm_password: e.target.value })}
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
          <MuiFormControl component="fieldset" margin="normal">
            <FormLabel component="legend">Role</FormLabel>
            <RadioGroup
              row
              value={user.role_id.toString()}
              onChange={(e) => setUser({ ...user, role_id: parseInt(e.target.value, 10) })}
            >
              <FormControlLabel value="1" control={<Radio />} label="Super Admin" />
              <FormControlLabel value="2" control={<Radio />} label="Clinic" />
              <FormControlLabel value="3" control={<Radio />} label="Dentist" />
              <FormControlLabel value="4" control={<Radio />} label="Patient" />
            </RadioGroup>
          </MuiFormControl>
          <FormControl fullWidth margin="normal">
            <FormControlLabel
              control={
                <Checkbox
                  checked={user.is_active}
                  onChange={(e) =>
                    setUser({ ...user, is_active: e.target.checked })
                  }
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
            <Button variant="contained" color="secondary" onClick={() => router.push('/superadmin/users')}>
              Back
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
}