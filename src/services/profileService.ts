import { API_PATHS } from '../constants/api'
import type { ApiUser } from '../types/api'
import type { User } from '../types/auth'
import { apiClient } from './apiClient'

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export async function changePassword(p: ChangePasswordPayload): Promise<void> {
  await apiClient<unknown>(API_PATHS.changePassword, {
    method: 'PUT',
    body: JSON.stringify({
      current_password: p.currentPassword,
      password: p.newPassword,
      password_confirmation: p.confirmPassword,
    }),
  })
}

export async function updateName(userId: string, name: string): Promise<User> {
  const { data } = await apiClient<ApiUser>(`${API_PATHS.users}/${userId}`, {
    method: 'PATCH',
    body: JSON.stringify({ name }),
  })
  return { id: data.id, name: data.name, email: data.email }
}