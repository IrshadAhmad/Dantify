'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
import { useParams, useRouter } from 'next/navigation'; // Use next/navigation instead of next/router
import { getClinicById } from '../actions';
import { Clinic } from '../../../../types';

export default function ViewClinicPage() {
    const { id } = useParams();
    const router = useRouter();
    const [clinic, setClinic] = useState<Clinic | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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

    return (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
                <Typography variant="h4" gutterBottom>
                    Clinic Details
                </Typography>

                <Paper sx={{ padding: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Name: {clinic.name}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Address: {clinic.address}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        City: {clinic.city}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Country: {clinic.country}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Phone: {clinic.phone}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Email: {clinic.email}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Status: {clinic.is_active ? 'Active' : 'Inactive'}
                    </Typography>
                </Paper>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
                    <Button variant="contained" color="primary" onClick={() => router.push(`/superadmin/clinics/${id}/edit`)}>
                        Edit
                    </Button>
                    &nbsp;

                    <Button variant="contained" color="secondary" onClick={() => router.push(`/superadmin/clinics`)}>
                        Back
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}