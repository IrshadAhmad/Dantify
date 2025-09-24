export interface Patient {
    id: number;
    first_name: string;
    last_name: string;
    gender: string;
    dob: Date;
    address: string;
    city: string;
    country: string;
    phone: string;
    email: string;
    user_id: number;
    insurer_id: number;
    is_active?: boolean;
}
