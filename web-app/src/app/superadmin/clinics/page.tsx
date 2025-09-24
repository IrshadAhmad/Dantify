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
import { getClinics, deleteClinic } from './actions'; // Ensure deleteClinic exists
import { Clinic } from '../../../types';

export default function ClinicsListPage() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; clinicId: number | null }>({
    open: false,
    clinicId: null,
  });
  
  const router = useRouter();
  const theme = useTheme();

  // Fetch all clinics
  const fetchClinics = async () => {
    const clinics = await getClinics();
    setClinics(clinics);
  };

  useEffect(() => {
    fetchClinics();
  }, []);

  // Handle delete confirmation
  const handleDeleteConfirm = (clinicId: number) => {
    setDeleteConfirm({ open: true, clinicId });
  };

  // Handle delete action
  const handleDelete = async () => {
    if (deleteConfirm.clinicId) {
      await deleteClinic(deleteConfirm.clinicId); // Call API to delete
      setDeleteConfirm({ open: false, clinicId: null });
      fetchClinics(); // Refresh the list after deleting
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Clinics
        </Typography>

        {/* Add New Clinic Button */}
        <Button
          variant="contained"
          onClick={() => router.push('/superadmin/clinics/new')}
          startIcon={<AddIcon />}
          sx={{ mb: 3 }}
        >
          Create New Clinic
        </Button>

        {/* Clinic List */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: theme.palette.primary.main }}>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>ID</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Name</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Email</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Phone</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Is Active?</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clinics.map((clinic, index) => (
                <TableRow
                  key={clinic.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? theme.palette.background.paper : theme.palette.action.hover,
                  }}
                >
                  <TableCell>{clinic.id}</TableCell>
                  <TableCell>{clinic.name}</TableCell>
                  <TableCell>{clinic.email}</TableCell>
                  <TableCell>{clinic.phone}</TableCell>
                  <TableCell>{clinic.is_active ? 'Yes' : 'No'}</TableCell>
                  <TableCell>
                    {/* View Action */}
                    <IconButton
                      onClick={() => router.push(`/superadmin/clinics/${clinic.id}`)}
                      color="primary"
                      aria-label="view"
                    >
                      <ViewIcon />
                    </IconButton>

                    {/* Edit Action */}
                    <IconButton
                      onClick={() => router.push(`/superadmin/clinics/${clinic.id}/edit`)}
                      color="secondary"
                      aria-label="edit"
                    >
                      <EditIcon />
                    </IconButton>

                    {/* Delete Action with Confirmation */}
                    <IconButton
                      onClick={() => handleDeleteConfirm(clinic.id)}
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
          onClose={() => setDeleteConfirm({ open: false, clinicId: null })}
        >
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogContent>
            <DialogContentText>Are you sure you want to delete this clinic?</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteConfirm({ open: false, clinicId: null })} color="primary">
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
