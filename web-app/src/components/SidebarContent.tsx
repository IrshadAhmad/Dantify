"use client";

import { useState } from "react";
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Collapse,
} from "@mui/material";
import {
  Business,
  Person,
  People,
  AlarmOn,
  Schedule,
  MedicalServices,
  EditNote,
  AttachMoney,
  Payment,
  Dashboard,
  Folder,
  ExpandLess,
  ExpandMore,
  Description,
  Image,
  X,
} from "@mui/icons-material";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const sidebarItems = [
  { text: "Dashboard", icon: <Dashboard />, path: "/superadmin", role: 1 },
  { text: "Manage Users", icon: <People />, path: "/superadmin/users", role: 1 },
  { text: "Manage Insurers", icon: <Business />, path: "/superadmin/insurers", role: 1 },
  { text: "Manage Clinics", icon: <Business />, path: "/superadmin/clinics", role: 1 },
  { text: "Manage Dentists", icon: <Person />, path: "/superadmin/dentists", role: 1 },

  { text: "Dashboard", icon: <Dashboard />, path: "/clinic", role: 2 },
  {
    text: "Manage Patients",
    icon: <Person />,
    role: 2,
    subItems: [
      { text: "Patient Info", path: "/clinic/patients" },
      { text: "Appointments", path: "/clinic/appointments" },
      { text: "Follow-up", path: "/clinic/followups" },
      { text: "Documents", path: "/clinic/documents", icon: <Description /> },
      { text: "Images/X-Rays", path: "/clinic/images", icon: <Image /> },
    ],
  },
  {
    text: "Manage Bills",
    icon: <AttachMoney />,
    role: 2,
    subItems: [
      { text: "Generate", path: "/clinic/bills/generate" },
      { text: "Send Reminders", path: "/clinic/bills/reminders" },
    ],
  },

  { text: "Dashboard", icon: <Dashboard />, path: "/dentist", role: 3 },
  {
    text: "Manage Patients",
    icon: <Person />,
    role: 3,
    subItems: [
      { text: "Patient Info", path: "/dentist/patients" },
      { text: "Appointments", path: "/dentist/appointments" },
      { text: "Follow-up", path: "/dentist/followups" },
      { text: "Treatment", path: "/dentist/treatment" },
      { text: "Treatment-Plans", path: "/dentist/treatmentplans", icon: <Schedule /> },
      { text: "Treatment-Services", path: "/dentist/treatmentservices", icon: <MedicalServices /> },
      { text: "Prescriptions", path: "/dentist/prescriptions", icon: <EditNote /> },
    ],
  },

  { text: "Dashboard", icon: <Dashboard />, path: "/patient", role: 4 },
  { text: "My Appointments", icon: <AlarmOn />, path: "/patient/appointments", role: 4 },
  { text: "My Treatments", icon: <MedicalServices />, path: "/patient/viewbills", role: 4 },
  { text: "My Documents", icon: <Folder />, path: "/patient/viewbills", role: 4 },
  { text: "X-Rays/Images", icon: <Image />, path: "/patient/viewbills", role: 4 },
  { text: "Pay Bills", icon: <Payment />, path: "/patient/paybills", role: 4 },
];

export const SidebarContent = ({ roleId }: { roleId: number }) => {
  const [openMenus, setOpenMenus] = useState<{ [key: string]: boolean }>({});
  const pathname = usePathname();
  const filteredItems = sidebarItems.filter((item) => item.role === roleId);

  const handleToggle = (text: string) => {
    setOpenMenus((prev) => ({ ...prev, [text]: !prev[text] }));
  };

  return (
    <List>
      {filteredItems.map((item, index) => (
        <div key={index}>
          {item.subItems ? (
            <>
              <ListItemButton onClick={() => handleToggle(item.text)}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
                {openMenus[item.text] ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
              <Collapse in={openMenus[item.text]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.subItems.map((subItem, subIndex) => (
                    <ListItemButton key={subIndex} component={Link} href={subItem.path} sx={{ pl: 4 }}>
                      <ListItemIcon>{subItem.icon || <Folder />}</ListItemIcon>
                      <ListItemText primary={subItem.text} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </>
          ) : (
            <ListItem disablePadding>
              <ListItemButton component={Link} href={item.path}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          )}
        </div>
      ))}
    </List>
  );
};
