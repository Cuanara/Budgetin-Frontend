import { API_PATHS } from '../constants/api'
import type {
  ApiNotification,
  AppNotification,
  BroadcastNotificationPayload,
  NotificationType,
  Paginated,
} from '../types/notification'
import { apiClient } from './apiClient'

// type dari BE -> type di FE
// (REST lama: nama class, notifikasi baru & siaran realtime: snake_case)
const TYPE_MAP: Record<string, NotificationType> = {
  WishlistDelayEnded: 'delayEnd',
  wishlist_delay_ended: 'delayEnd',
  WishlistDelayReminderz: 'delayReminder',
  wishlist_delay_reminder: 'delayReminder',
  WishlistDelayStarted: 'delayStart',
  wishlist_delay_started: 'delayStart',
  delayEnd: 'delayEnd',
  delayReminder: 'delayReminder',
  delayStart: 'delayStart',
  balance: 'balance',
  balance_sufficient: 'balance',
  wishlist_balance_sufficient: 'balance',
  WishlistBalanceSufficient: 'balance',
  transaction: 'transaction',
  transaction_success: 'transaction',
  transaction_created: 'transaction',
  TransactionCreated: 'transaction',
  TransactionSuccess: 'transaction',
  budget: 'budget',
}

function resolveType(
  rawType: string,
  title?: string,
  message?: string,
): NotificationType {
  if (TYPE_MAP[rawType]) return TYPE_MAP[rawType]

  const key = rawType.toLowerCase()
  if (key.includes('transaction') || key.includes('transaksi')) return 'transaction'
  if (key.includes('balance') || key.includes('saldo')) return 'balance'
  if (key.includes('delay') || key.includes('tunda')) {
    if (key.includes('start') || key.includes('mulai')) return 'delayStart'
    if (key.includes('remind') || key.includes('ingat')) return 'delayReminder'
    return 'delayEnd'
  }
  if (key.includes('budget')) return 'budget'

  const text = `${title ?? ''} ${message ?? ''}`.toLowerCase()
  if (text.includes('transaksi')) return 'transaction'
  if (text.includes('saldo sudah cukup') || text.includes('checkout')) return 'balance'
  if (text.includes('masa tunda')) {
    if (text.includes('dimulai')) return 'delayStart'
    if (text.includes('pengingat') || text.includes('hampir')) return 'delayReminder'
    return 'delayEnd'
  }
  if (text.includes('budget')) return 'budget'

  return 'general'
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
  const type = resolveType(n.type, n.data?.title, n.data?.message)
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

// notifikasi yang masuk lewat WebSocket: baru saja dibuat, belum dibaca
export function fromBroadcast(p: BroadcastNotificationPayload): AppNotification {
  const type = resolveType(p.type, p.title, p.message)
  const now = new Date()

  return {
    id: p.id,
    type,
    title: p.title ?? DEFAULT_TITLE[type],
    message: p.message ?? '',
    daysAgo: 0,
    time: `${pad(now.getHours())}.${pad(now.getMinutes())}`,
    read: false,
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
