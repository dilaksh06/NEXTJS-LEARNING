// Payload sent to login API
export interface LoginPayload {
  email: string;
  password: string;
}

// Payload sent to register API
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

// User roles (match backend)
export type UserRole = "admin" | "user";

// User object returned from API
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}

// Login / Register response
export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}
