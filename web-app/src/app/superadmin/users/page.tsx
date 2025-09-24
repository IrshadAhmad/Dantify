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
import { getUsers, deleteUser } from './actions'; // Ensure deleteUser exists
import { User } from '../../../types';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; userId: number | null }>({
    open: false,
    userId: null,
  });
  
  const router = useRouter();
  const theme = useTheme();

  // Fetch all users
  const fetchUsers = async () => {
    const users = await getUsers();
    setUsers(users);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle delete confirmation
  const handleDeleteConfirm = (userId: number) => {
    setDeleteConfirm({ open: true, userId });
  };

  // Handle delete action
  const handleDelete = async () => {
    if (deleteConfirm.userId) {
      await deleteUser(deleteConfirm.userId); // Call API to delete
      setDeleteConfirm({ open: false, userId: null });
      fetchUsers(); // Refresh the list after deleting
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Box component="main" sx={{ marginLeft: "240px", padding: "80px 20px" }}>
        <Typography variant="h4" gutterBottom>
          Users
        </Typography>

        {/* Add New User Button */}
        <Button
          variant="contained"
          onClick={() => router.push('/superadmin/users/new')}
          startIcon={<AddIcon />}
          sx={{ mb: 3 }}
        >
          Create New User
        </Button>

        {/* User List */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: theme.palette.primary.main }}>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>ID</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Email</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Phone</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Role</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Is Active?</TableCell>
                <TableCell sx={{ color: theme.palette.primary.contrastText }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user, index) => (
                <TableRow
                  key={user.id}
                  sx={{
                    backgroundColor: index % 2 === 0 ? theme.palette.background.paper : theme.palette.action.hover,
                  }}
                >
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>{user.role_id}</TableCell>
                  <TableCell>{user.is_active ? 'Yes' : 'No'}</TableCell>
                  <TableCell>
                    {/* View Action */}
                    <IconButton
                      onClick={() => router.push(`/superadmin/users/${user.id}`)}
                      color="primary"
                      aria-label="view"
                    >
                      <ViewIcon />
                    </IconButton>

                    {/* Edit Action */}
                    <IconButton
                      onClick={() => router.push(`/superadmin/users/${user.id}/edit`)}
                      color="secondary"
                      aria-label="edit"
                    >
                      <EditIcon />
                    </IconButton>

                    {/* Delete Action with Confirmation */}
                    <IconButton
                      onClick={() => handleDeleteConfirm(user.id)}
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
          onClose={() => setDeleteConfirm({ open: false, userId: null })}
        >
          <DialogTitle>Confirm Deletion</DialogTitle>
          <DialogContent>
            <DialogContentText>Are you sure you want to delete this user?</DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDeleteConfirm({ open: false, userId: null })} color="primary">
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
