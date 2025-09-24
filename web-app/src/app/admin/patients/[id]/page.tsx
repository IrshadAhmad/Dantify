'use client';

import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Button } from '@mui/material';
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
                setError('Failed to fetch patient details');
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
                <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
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
                <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
                    <Typography variant="h4" gutterBottom>
                        Error: {error}
                    </Typography>
                </Box>
            </Box>
        );
    }
    // If patient is not found, show a message
    if (!patient) {
        return (
            <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
                    <Typography variant="h4" gutterBottom>
                        Patient not found
                    </Typography>
                </Box>
            </Box>
        );
    }

    return (
        <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
                <Typography variant="h4" gutterBottom>
                    Patient Details
                </Typography>

                <Paper sx={{ padding: 3 }}>
                    <Typography variant="h6" gutterBottom>
                        Name: {patient.patientname}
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
                <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
                    <Button variant="contained" color="primary" onClick={() => router.push(`/admin/patients/${id}/edit`)}>
                        Edit
                    </Button>
                    &nbsp;

                    <Button variant="contained" color="secondary" onClick={() => router.push(`/admin/patients`)}>
                        Back
                    </Button>
                </Box>
            </Box>
        </Box>
    );
}