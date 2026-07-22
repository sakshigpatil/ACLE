import { api } from './api';

export interface ProfilePayload {
  full_name?: string | null;
  headline?: string | null;
  professional_bio?: string | null;
  profile_picture_url?: string | null;
  skills?: string[] | null;
  social_links?: Record<string, string> | null;
  location?: string | null;
}

export async function getProfile() {
  const { data } = await api.get('/profile');
  return data as ProfilePayload & { id: number; user_id: number };
}

export async function updateProfile(payload: ProfilePayload) {
  const { data } = await api.put('/profile', payload);
  return data as ProfilePayload & { id: number; user_id: number };
}
