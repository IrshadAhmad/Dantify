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
    Description,
    Image,
} from "@mui/icons-material";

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