import api from "../lib/axios";
import type { LoginPayload, AuthResponse,RegisterPayload } from "../types/user";

export const userService = {
  login: async (data: LoginPayload): Promise<AuthResponse> => {
  const res = await api.post("/auth/login", data);
  return res.data;
},

register: async (data: RegisterPayload): Promise<AuthResponse> => {
  const res = await api.post("/auth/register", data);
  return res.data;
}

};
