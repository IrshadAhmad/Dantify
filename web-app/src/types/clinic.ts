export interface Clinic {
    id: number;
    name: string;
    address: string;
    city: string;
    country: string;
    phone: string;
    email: string;
    password: string;
    confirm_password: string;
    user_id: number;
    is_active?: boolean;
}