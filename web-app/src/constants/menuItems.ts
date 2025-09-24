import {
    Dashboard,
    People,
    Business,
    Person,
    AlarmOn,
    Message,
    AttachMoney,
    MedicalServices,
    EditNote,
    Payment,
    Schedule,
  } from "@mui/icons-material";
  
  // Store icons as references (not JSX elements)
  export const menuItems = [
    { text: "Dashboard", icon: Dashboard, path: "/superadmin", role: 1 },
    { text: "Manage Users", icon: People, path: "/superadmin/users", role: 1 },
    { text: "Manage Insurers", icon: Business, path: "/superadmin/insurers", role: 1 },
    { text: "Manage Clinics", icon: Business, path: "/superadmin/clinics", role: 1 },
    { text: "Manage Dentists", icon: Person, path: "/superadmin/dentists", role: 1 },
    { text: "Dashboard", icon: Dashboard, path: "/clinic", role: 2 },
    { text: "Manage Patients", icon: Person, path: "/clinic/patients", role: 2 },
    { text: "Manage Appointments", icon: AlarmOn, path: "/clinic/appointments", role: 2 },
    { text: "Follow-Up Patients", icon: Message, path: "/clinic/followups", role: 2 },
    { text: "Manage Bills", icon: AttachMoney, path: "/clinic/managebills", role: 2 },
    { text: "Dashboard", icon: Dashboard, path: "/dentist", role: 3 },
    { text: "Treatment-Plans", icon: Schedule, path: "/dentist/treatmentplans", role: 3 },
    { text: "Treatment-Services", icon: MedicalServices, path: "/dentist/treatmentservices", role: 3 },
    { text: "Prescriptions", icon: EditNote, path: "/dentist/prescriptions", role: 3 },
    { text: "Dashboard", icon: Dashboard, path: "/patient", role: 4 },
    { text: "Request Appointments", icon: AlarmOn, path: "/patient/appointments", role: 4 },
    { text: "View Bills", icon: AttachMoney, path: "/patient/viewbills", role: 4 },
    { text: "Pay Bills", icon: Payment, path: "/patient/paybills", role: 4 },
  ];
  