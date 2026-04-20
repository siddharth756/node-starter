import { UserRole } from "./enums";

export interface UserPayload {
    email?: string;
    password?: string;
    role?: UserRole;
    name?: string;
    mobile?: string;
    address?: string,
}

export interface UserParams {
    page: number;
    limit: number;
    role?: UserRole;
    search?: string;
    sortBy?: 'created_at' | 'email';
    sortOrder?: 'ASC' | 'DESC';
}