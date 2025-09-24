'use client';

import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Box, Avatar, Menu, MenuItem, IconButton, useMediaQuery, useTheme } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { RoleEnum } from '../types';
import { LAYOUT } from '../constants';
import { useAuth } from 'context/AuthProvider';

const Header: React.FC = () => {
  const { user, logout } = useAuth(); // Use useAuth
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getRoleTitle = (role: RoleEnum | undefined): string => {
    switch (role) {
      case RoleEnum.SuperAdmin:
        return 'Super Admin Dashboard';
      case RoleEnum.Clinic:
        return 'Clinic Dashboard';
      case RoleEnum.Dentist:
        return 'Dentist Dashboard';
      case RoleEnum.Patient:
        return 'Patient Dashboard';
      default:
        return 'Dashboard';
    }
  };

  return (
    <AppBar position="static" style={{ height: LAYOUT.HEADER_HEIGHT }}>
      <Toolbar>
        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
          <Link href="/">
            <Image
              src="/tooth4.png"
              alt="Zahntify Logo"
              priority
              width={40}
              height={40}
              style={{ verticalAlign: 'middle', marginRight: '10px' }}
            />
          </Link>
          <Typography variant="h6" component="div">
            {getRoleTitle(user?.role_id)}
          </Typography>
        </Box>
        {user && (
          <div>
            <IconButton onClick={handleMenu}>
              <Avatar alt={user.username} src="/static/images/avatar/2.jpg" />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
            >
              <MenuItem onClick={handleClose}>Settings</MenuItem>
              <MenuItem onClick={handleClose}>Change Password</MenuItem>
              <MenuItem onClick={() => { handleClose(); logout(); }}>Logout</MenuItem>
            </Menu>
          </div>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;