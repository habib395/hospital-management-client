export type UserRole = "admin" | "doctor" | "staff" | "user";

export interface User {
    name: string;
    email: string;
    role: UserRole;
}

export interface AuthResponse {
    accessToken: string;
    user: User;
}
