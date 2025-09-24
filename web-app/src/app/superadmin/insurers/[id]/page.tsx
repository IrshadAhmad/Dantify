'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import { useParams, useRouter } from 'next/navigation'; // Use next/navigation instead of next/router
import { getInsurerById } from '../actions';
import { Insurer } from '../../../../types';

export default function ViewInsurerPage() {
    const { id } = useParams();
    const router = useRouter();
    const [insurer, setInsurer] = useState<Insurer | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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

    return (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
                <Typography variant="h4" gutterBottom>
                    Insurer Details
                </Typography>

                <Paper sx={{ padding: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Name: {insurer.name}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Address: {insurer.address}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        City: {insurer.city}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Country: {insurer.country}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Phone: {insurer.phone}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Email: {insurer.email}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Status: {insurer.is_active ? 'Active' : 'Inactive'}
                    </Typography>
                </Paper>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
                    <Button variant="contained" color="primary" onClick={() => router.push(`/superadmin/insurers/${id}/edit`)}>
                        Edit
                    </Button>
                    &nbsp;

                    <Button variant="contained" color="secondary" onClick={() => router.push(`/superadmin/insurers`)}>
                        Back
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}