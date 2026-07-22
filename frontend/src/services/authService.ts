import { api } from './api';

export interface RegisterPayload {
  email: string;
  password: string;
  role: 'student' | 'instructor';
  full_name?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  email: string;
  is_active: boolean;
  is_verified: boolean;
  role?: { id: number; name: string; description?: string | null };
  profile?: Record<string, unknown> | null;
}

export interface TokenPair {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export async function register(payload: RegisterPayload) {
  const { data } = await api.post('/auth/register', payload);
  return data as { user: AuthUser; profile?: Record<string, unknown> | null; verification_token?: string | null };
}

export async function login(payload: LoginPayload) {
  const { data } = await api.post('/auth/login', payload);
  return data as TokenPair;
}

export async function me() {
  const { data } = await api.get('/auth/me');
  return data as AuthUser;
}

export async function refreshToken(refresh_token: string) {
  const { data } = await api.post('/auth/refresh-token', { refresh_token });
  return data as TokenPair;
}

export async function logout(refresh_token: string) {
  await api.post('/auth/logout', { refresh_token });
}

export async function forgotPassword(email: string) {
  const { data } = await api.post('/auth/forgot-password', { email });
  return data as { message: string; reset_token?: string };
}

export async function resetPassword(token: string, new_password: string) {
  const { data } = await api.post('/auth/reset-password', { token, new_password });
  return data as { message: string };
}
