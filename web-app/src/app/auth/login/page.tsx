'use client';

import { useState } from 'react';
import { Box, Card, CardContent, CardHeader, Container, Link, TextField, Typography, Button } from '@mui/material';
import { useRouter } from 'next/navigation';
import apiClient from '../../../lib/api';
import { useAuth } from '../../../context/AuthProvider';
import { AuthResponse } from '../../../types';
import { redirectBasedOnRole } from '../../../utils/redirectBasedOnRole';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { login } = useAuth()!;

  const handleLogin = async () => {
    try {
      const response = await apiClient.post<AuthResponse>('/auth/login', { email, password });
  
      if (response.data.token && response.data.user) {
        await login(response.data.token, 'bearer', response.data.user);
  
        redirectBasedOnRole(response.data.user.role_id, router); // Then redirect
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError('An unexpected error occurred');
      }
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
    >
      <Container maxWidth="sm">
        <Card>
          <CardHeader title="Login" />
          <CardContent>
            <Typography variant="h6" align="center">
              Please enter your credentials
            </Typography>
            <TextField
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
            {error && (
              <Typography color="error" sx={{ mt: 2 }}>
                {error}
              </Typography>
            )}
            <Button
              variant="contained"
              color="primary"
              onClick={handleLogin}
              fullWidth
              sx={{ mt: 2 }}
            >
              Login
            </Button>
            <Box sx={{ mt: 2 }}>
              Forgot password? &nbsp;
              <Link href="/auth/forgot-password" underline="hover">
                Reset it from here
              </Link>
            </Box>
            <Box sx={{ mt: 2 }}>
              Not registered yet? &nbsp;
              <Link href="/auth/register" underline="hover">
                Sign up here
              </Link>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

