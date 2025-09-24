'use client'; // Mark this as a Client Component
import {
  Box,
  Typography,
  Button,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  useTheme,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import {
  Add as AddIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getPatients, searchPatientsByEmail, searchPatientsByPhone, deletePatient } from './actions'; // Ensure deletePatient exists
import { Patient } from '../../../types';

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchEmail, setSearchEmail] = useState('');
  const [searchPhone, setSearchPhone] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; patientId: number | null }>({
    open: false,
    patientId: null,
  });
  
  const router = useRouter();
  const theme = useTheme();

  // Fetch all patients
  const fetchPatients = async () => {
    const patients = await getPatients();
    setPatients(patients);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Handle delete confirmation
  const handleDeleteConfirm = (patientId: number) => {
    setDeleteConfirm({ open: true, patientId });
  };

  // Handle delete action
  const handleDelete = async () => {
    if (deleteConfirm.patientId) {
      await deletePatient(deleteConfirm.patientId); // Call API to delete
      setDeleteConfirm({ open: false, patientId: null });
      fetchPatients(); // Refresh the list after deleting
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ padding: { xs: 1, sm: 2 } }}>
        <Typography variant="h4" gutterBottom>
          Patients
        </Typography>

        {/* Add New Patient Button */}
        <Button
          variant="contained"
          onClick={() => router.push('/admin/patients/new')}
          startIcon={<AddIcon />}
          sx={{ mb: 3 }}
        >
          Create New Patient
        </Button>

        {/* Patient List */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: theme.palette.primary.main }}>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>ID</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>First Name</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Last Name</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Email</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Phone</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Is Active?</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {patients.map((patient, index) => (
                <TableRow
                  key={patient.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? theme.palette.background.paper : theme.palette.action.hover,
                  }}
                >
                  <TableCell>{patient.id}</TableCell>
                  <TableCell>{patient.first_name}</TableCell>
                  <TableCell>{patient.last_name}</TableCell>
                  <TableCell>{patient.email}</TableCell>
                  <TableCell>{patient.phone}</TableCell>
                  <TableCell>{patient.is_active ? 'Yes' : 'No'}</TableCell>
                  <TableCell>
                    {/* View Action */}
                    <IconButton
                      onClick={() => router.push(`/admin/patients/${patient.id}`)}
                      color="primary"
                      aria-label="view"
                    >
                      <ViewIcon />
                    </IconButton>

                    {/* Edit Action */}
                    <IconButton
                      onClick={() => router.push(`/admin/patients/${patient.id}/edit`)}
                      color="secondary"
                      aria-label="edit"
                    >
                      <EditIcon />
                    </IconButton>

                    {/* Delete Action with Confirmation */}
                    <IconButton
                      onClick={() => handleDeleteConfirm(patient.id)}
                      color="error"
                      aria-label="delete"
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={deleteConfirm.open}
          onClose={() => setDeleteConfirm({ open: false, patientId: null })}
        >
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogContent>
            <DialogContentText>Are you sure you want to delete this patient?</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteConfirm({ open: false, patientId: null })} color="primary">
              Cancel
            </Button>
            <Button onClick={handleDelete} color="error" autoFocus>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
}
