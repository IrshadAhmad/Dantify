"use client";

import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@mui/material/styles";

interface SidebarMenuProps {
  menuItems: { text: string; icon: React.ElementType; path: string }[];
}

const SidebarMenu = ({ menuItems }: SidebarMenuProps) => {
  const pathname = usePathname();
  const theme = useTheme();

  return (
    <List>
      {menuItems.map((item, index) => {
        const isActive = pathname === item.path;
        const IconComponent = item.icon; // ✅ Store the reference to the icon

        return (
          <ListItem key={index} disablePadding>
            <ListItemButton
              component={Link}
              href={item.path}
              sx={{
                color: isActive
                  ? theme.palette.primary.darker
                  : theme.palette.primary.contrastText,
                backgroundColor: isActive
                  ? theme.palette.primary.lighter
                  : "transparent",
                "&:hover": {
                  backgroundColor: theme.palette.primary.darkChannel,
                  color: theme.palette.primary.lighterChannel,
                },
                borderRadius: "8px",
                marginBottom: "5px",
              }}
            >
              <ListItemIcon sx={{ color: theme.palette.primary.contrastText }}>
                <IconComponent /> {/* ✅ Render the icon component */}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
};

export default SidebarMenu;
