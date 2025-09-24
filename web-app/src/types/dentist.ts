export interface Dentist {
    id: number;
    name: string;
    address: string;
    city: string;
    country: string;
    phone: string;
    email: string;
    specialization: string;
    schedule: { [day: string]: { start: string; end: string } };
    clinic_id: number;
    user_id: number;
    is_active?: boolean;
}