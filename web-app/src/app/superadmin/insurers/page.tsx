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
import { getInsurers, deleteInsurer } from './actions'; // Ensure deleteInsurer exists
import { Insurer } from '../../../types';

export default function InsurersPage() {
  const [insurers, setInsurers] = useState<Insurer[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; insurerId: number | null }>({
    open: false,
    insurerId: null,
  });
  
  const router = useRouter();
  const theme = useTheme();

  // Fetch all insurers
  const fetchInsurers = async () => {
    const insurers = await getInsurers();
    setInsurers(insurers);
  };

  useEffect(() => {
    fetchInsurers();
  }, []);

  // Handle delete confirmation
  const handleDeleteConfirm = (insurerId: number) => {
    setDeleteConfirm({ open: true, insurerId });
  };

  // Handle delete action
  const handleDelete = async () => {
    if (deleteConfirm.insurerId) {
      await deleteInsurer(deleteConfirm.insurerId); // Call API to delete
      setDeleteConfirm({ open: false, insurerId: null });
      fetchInsurers(); // Refresh the list after deleting
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Insurers
        </Typography>

        {/* Add New Insurer Button */}
        <Button
          variant="contained"
          onClick={() => router.push('/superadmin/insurers/new')}
          startIcon={<AddIcon />}
          sx={{ mb: 3 }}
        >
          Create New Insurer
        </Button>

        {/* Insurer List */}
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
              {insurers.map((insurer, index) => (
                <TableRow
                  key={insurer.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? theme.palette.background.paper : theme.palette.action.hover,
                  }}
                >
                  <TableCell>{insurer.id}</TableCell>
                  <TableCell>{insurer.name}</TableCell>
                  <TableCell>{insurer.email}</TableCell>
                  <TableCell>{insurer.phone}</TableCell>
                  <TableCell>{insurer.is_active ? 'Yes' : 'No'}</TableCell>
                  <TableCell>
                    {/* View Action */}
                    <IconButton
                      onClick={() => router.push(`/superadmin/insurers/${insurer.id}`)}
                      color="primary"
                      aria-label="view"
                    >
                      <ViewIcon />
                    </IconButton>

                    {/* Edit Action */}
                    <IconButton
                      onClick={() => router.push(`/superadmin/insurers/${insurer.id}/edit`)}
                      color="secondary"
                      aria-label="edit"
                    >
                      <EditIcon />
                    </IconButton>

                    {/* Delete Action with Confirmation */}
                    <IconButton
                      onClick={() => handleDeleteConfirm(insurer.id)}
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
          onClose={() => setDeleteConfirm({ open: false, insurerId: null })}
        >
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogContent>
            <DialogContentText>Are you sure you want to delete this insurer?</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteConfirm({ open: false, insurerId: null })} color="primary">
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
