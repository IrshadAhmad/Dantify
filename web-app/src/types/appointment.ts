export interface Appointment {
    id: number;
    date: string;
    doctor_id: number;
    patient_id: number;
    status: AppointmentStatus;
}

export enum AppointmentStatus {
    Scheduled = "Scheduled",
    Confirmed = "Confirmed",
    Completed = "Completed",
    Cancelled = "Cancelled",
}
