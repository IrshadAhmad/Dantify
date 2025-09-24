'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthProvider';
import { Avatar, Menu, MenuItem, IconButton, Typography } from '@mui/material';
import { Logout, Settings } from '@mui/icons-material';

export default function UserAvatarDropdown() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [avatarUrl, setAvatarUrl] = useState<string>('');

  // Fetch the avatar URL from localStorage only on the client side
  useEffect(() => {
    const storedAvatarUrl = localStorage.getItem('avatarUrl') || '/assets/images/avatar/avatar.jpg';
    setAvatarUrl(storedAvatarUrl);
  }, []);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    router.push('/auth/login');
    handleMenuClose();
  };

  const handleSettings = () => {
    router.push('/settings');
    handleMenuClose();
  };

  if (!user) {
    return null;
  }

  return (
    <>
      {/* User Avatar */}
      <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
        <Avatar alt={user?.username} src={avatarUrl} />
      </IconButton>

      {/* Dropdown Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {/* Logout Option */}
        <MenuItem onClick={handleLogout}>
          <Logout sx={{ mr: 1 }} />
          <Typography>Logout</Typography>
        </MenuItem>
        <MenuItem onClick={handleSettings}>
          <Settings sx={{ mr: 1 }} />
          <Typography>Settings</Typography>
        </MenuItem>
      </Menu>
    </>
  );
}
