import { apiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/types/api";

interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
  };
  token: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  email: string;
  name: string;
  password: string;
}

export function login(payload: LoginPayload) {
  return apiClient
    .post("auth/login", { json: payload })
    .json<ApiResponse<AuthResponse>>();
}

export function register(payload: RegisterPayload) {
  return apiClient
    .post("auth/register", { json: payload })
    .json<ApiResponse<AuthResponse>>();
}

export const authKeys = {
  all: ["auth"] as const,
  login: ["auth", "login"] as const,
  register: ["auth", "register"] as const,
};