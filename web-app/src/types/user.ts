export interface Role {
    id: number;
    name: string;
    description?: string; // Optional field
}

export enum RoleEnum {
    SuperAdmin = 1,
    Clinic = 2,
    Dentist = 3,
    Patient = 4
}

export interface User {
    id: number;
    email: string,
    password: string,
    confirm_password: string, // Add confirm_password field
    phone: string,
    role_id: number, // Default role_id for dentist (adjust as needed)
    is_active: boolean // Default is_active to true
}

export interface UserResponse {
    id: number;
    username: string;
    email: string;
    phone: string;
    role_id: number;
    is_active: boolean;
};

export interface AuthRegister {
    email: string,
    password: string,
    confirm_password: string, // Add confirm_password field
    phone: string,
    role_id: number, // Default role_id for dentist (adjust as needed)
    is_active: boolean // Default is_active to true
}

export interface AuthResponse {
    user: {
        id: number;
        username: string;
        email: string;
        phone: string;
        role_id: number;
        is_active: boolean;
    };
    token: string;
    refresh_token?: string; // Optional field
}

export interface AuthContextType {
    token: string | null;
    user: UserResponse | null;
    tokenType: string | null;
    login: (token: string, tokenType: string, user: UserResponse) => void
    logout: () => void
}