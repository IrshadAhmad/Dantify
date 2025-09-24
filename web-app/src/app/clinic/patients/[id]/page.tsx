'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button, Alert } from '@mui/material';
import { useParams, useRouter } from 'next/navigation'; // Use next/navigation instead of next/router
import { getPatientById } from '../actions';
import { Patient } from '../../../../types';

export default function ViewPatientPage() {
    const { id } = useParams();
    const router = useRouter();
    const [patient, setPatient] = useState<Patient | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchPatient() {
            try {
                if (!id) return;
                const data = await getPatientById(Number(id));
                setPatient(data);
            } catch (err) {
                setError('Failed to fetch patient details: ' + err);
            } finally {
                setLoading(false);
            }
        }
        fetchPatient();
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
    // If patient is not found, show a message
    if (!patient) {
        return (
            <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
                    <Typography variant="h4" gutterBottom>
                        Patient not found
                    </Typography>
                </Box>
            </Box>
        );
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
                <Typography variant="h4" gutterBottom>
                    Patient Details
                </Typography>

                <Paper sx={{ padding: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Full Name: {patient.first_name + ' ' + patient.last_name}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Phone: {patient.phone}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Email: {patient.email}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                        Status: {patient.is_active ? 'Active' : 'Inactive'}
                    </Typography>
                </Paper>
                {error && (
                    <Alert severity="error" sx={{ marginTop: 2 }}>
                        {error}
                    </Alert>
                )}
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
                    <Button variant="contained" color="primary" onClick={() => router.push(`/clinic/patients/${id}/edit`)}>
                        Edit
                    </Button>
                    &nbsp;

                    <Button variant="contained" color="secondary" onClick={() => router.push(`/clinic/patients`)}>
                        Back
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}