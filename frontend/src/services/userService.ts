import { api } from './api';
import type { AuthUser } from './authService';

export interface UserListResponse {
  items: AuthUser[];
  total: number;
  page: number;
  limit: number;
}

export async function listUsers(params: { search?: string; role?: string; is_active?: boolean; page?: number; limit?: number }) {
  const { data } = await api.get('/users', { params });
  return data as UserListResponse;
}

export async function deleteUser(userId: number) {
  await api.delete(`/users/${userId}`);
}

export async function setUserStatus(userId: number, is_active: boolean) {
  const { data } = await api.patch('/users/status', { user_id: userId, is_active });
  return data as AuthUser;
}
