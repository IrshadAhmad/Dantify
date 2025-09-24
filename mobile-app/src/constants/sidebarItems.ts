export const sidebarItems = [
  { text: "Dashboard", icon: "dashboard", path: "/superadmin", role: 1 },
  { text: "Manage Users", icon: "people", path: "/superadmin/users", role: 1 },
  { text: "Manage Insurers", icon: "business", path: "/superadmin/insurers", role: 1 },
  { text: "Manage Clinics", icon: "business", path: "/superadmin/clinics", role: 1 },
  { text: "Manage Dentists", icon: "person", path: "/superadmin/dentists", role: 1 },

  { text: "Dashboard", icon: "dashboard", path: "/clinic", role: 2 },
  { text: "Manage Patients", icon: "person", path: "/clinic/patients", role: 2 },
  { text: "Manage Bills", icon: "attach-money", path: "/clinic/bills", role: 2 },

  { text: "Dashboard", icon: "dashboard", path: "/doctor", role: 3 },
  { text: "Manage Patients", icon: "person", path: "/doctor/patients", role: 3 },

  { text: "Dashboard", icon: "dashboard", path: "/patient", role: 4 },
  { text: "My Appointments", icon: "alarm-on", path: "/patient/appointments", role: 4 },
  { text: "My Treatments", icon: "medical-services", path: "/patient/treatments", role: 4 },
  { text: "My Documents", icon: "folder", path: "/patient/documents", role: 4 },
  { text: "X-Rays/Images", icon: "image", path: "/patient/images", role: 4 },
  { text: "Pay Bills", icon: "payment", path: "/patient/paybills", role: 4 },
];