import { API_PATHS } from '../constants/api'
import type {
  ApiNotification,
  AppNotification,
  NotificationType,
  Paginated,
} from '../types/notification'
import { apiClient } from './apiClient'

// type dari BE (nama class notifikasi) -> type di FE
const TYPE_MAP: Record<string, NotificationType> = {
  WishlistDelayEnded: 'delayEnd',
}

const DEFAULT_TITLE: Record<NotificationType, string> = {
  delayEnd: 'Masa Tunda Berakhir',
  delayReminder: 'Pengingat Masa Tunda',
  delayStart: 'Masa Tunda Dimulai',
  balance: 'Saldo Sudah Cukup',
  transaction: 'Transaksi Berhasil',
  budget: 'Pengingat Budget',
  general: 'Notifikasi',
}

const pad = (n: number) => String(n).padStart(2, '0')
const startOfDay = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()

function toAppNotification(n: ApiNotification): AppNotification {
  const created = new Date(n.created_at)
  const type = TYPE_MAP[n.type] ?? 'general'
  const daysAgo = Math.max(
    0,
    Math.round((startOfDay(new Date()) - startOfDay(created)) / 86_400_000),
  )

  return {
    id: n.id,
    type,
    title: n.data?.title ?? DEFAULT_TITLE[type],
    message: n.data?.message ?? '',
    daysAgo,
    time: `${pad(created.getHours())}.${pad(created.getMinutes())}`,
    read: n.is_read,
  }
}

export const notificationService = {
  async list(perPage = 50, signal?: AbortSignal): Promise<AppNotification[]> {
    const res = await apiClient<Paginated<ApiNotification>>(
      `${API_PATHS.notifications}?per_page=${perPage}`,
      { signal },
    )
    return res.data.data.map(toAppNotification)
  },

  async unreadCount(signal?: AbortSignal): Promise<number> {
    const res = await apiClient<{ count: number }>(
      API_PATHS.notificationsUnreadCount,
      { signal },
    )
    return res.data.count
  },

  async markAsRead(id: string): Promise<void> {
    await apiClient<ApiNotification>(`${API_PATHS.notifications}/${id}/read`, {
      method: 'PATCH',
    })
  },

  async markAllAsRead(): Promise<void> {
    await apiClient<{ updated: number }>(API_PATHS.notificationsReadAll, {
      method: 'PATCH',
    })
  },
}