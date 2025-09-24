'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import { useParams, useRouter } from 'next/navigation'; // Use next/navigation instead of next/router
import { getUserById } from '../actions';
import { User } from '../../../../types';

export default function ViewUserPage() {
    const { id } = useParams();
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchUser() {
            try {
                if (!id) return;
                const data = await getUserById(Number(id));
                setUser(data);
            } catch (err) {
                setError('Failed to fetch user details: ' + err);
            } finally {
                setLoading(false);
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

    // If there is an error, show an error message
    if (error) {
        return (
            <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
                    <Typography variant="h4" gutterBottom>
                        Error: {error}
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

    return (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
                <Typography variant="h4" gutterBottom>
                    User Details
                </Typography>

                <Paper sx={{ padding: 3 }}>
                    <Typography variant="body1" gutterBottom>
                        Phone: {user.phone}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Email: {user.email}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Status: {user.is_active ? 'Active' : 'Inactive'}
                    </Typography>
                </Paper>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
                    <Button variant="contained" color="primary" onClick={() => router.push(`/superadmin/users/${id}/edit`)}>
                        Edit
                    </Button>
                    &nbsp;

                    <Button variant="contained" color="secondary" onClick={() => router.push(`/superadmin/users`)}>
                        Back
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}