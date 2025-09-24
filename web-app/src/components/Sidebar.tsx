'use client';

import React, { useState } from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Collapse, useMediaQuery, useTheme } from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import Link from 'next/link';
import { LAYOUT } from '../constants';
import { sidebarItems } from './SidebarContent';
import { useAuth } from 'context/AuthProvider';

const Sidebar: React.FC = () => {
  const { user } = useAuth(); // Use useAuth
  const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleSubMenuClick = (index: number) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const drawer = (
    <div>
      <List>
        {sidebarItems.map((item, index) => {
          if (user?.role_id === item.role) {
            if (item.subItems) {
              return (
                <div key={item.text}>
                  <ListItem onClick={() => handleSubMenuClick(index)}>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText primary={item.text} />
                    {openSubMenus[index] ? <ExpandLess /> : <ExpandMore />}
                  </ListItem>
                  <Collapse in={openSubMenus[index]} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {item.subItems.map((subItem) => (
                        <ListItem
                          key={subItem.text}
                          sx={{ pl: 4 }}
                          component={Link}
                          href={subItem.path}
                        >
                          <ListItemText primary={subItem.text} />
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </div>
              );
            } else {
              return (
                <ListItem key={item.text} component={Link} href={item.path} style={{ width: "100%", display: "block" }}>
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItem>
              );
            }
          }
          return null;
        })}
      </List>
    </div>
  );

  return (
    <>
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: LAYOUT.SIDEBAR_WIDTH },
          }}
        >
          {drawer}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: LAYOUT.SIDEBAR_WIDTH },
          }}
          open
        >
          {drawer}
        </Drawer>
      )}
    </>
  );
};

export default Sidebar;