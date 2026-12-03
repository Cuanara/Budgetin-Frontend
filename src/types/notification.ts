export type NotificationType =
  | 'delayEnd'
  | 'delayReminder'
  | 'delayStart'
  | 'balance'
  | 'transaction'
  | 'budget'
  | 'general'

// bentuk yang dipakai komponen FE
export interface AppNotification {
  id: string
  type: NotificationType
  title: string
  message: string
  daysAgo: number
  time?: string
  read: boolean
}

// bentuk respons BE (NotificationResource)
export interface ApiNotification {
  id: string
  type: string // class_basename, contoh: 'WishlistDelayEnded'
  data: { title?: string; message?: string; [key: string]: unknown } | null
  read_at: string | null
  is_read: boolean
  created_at: string
}

// payload notifikasi realtime dari Reverb: isi toArray() + id + type
export interface BroadcastNotificationPayload {
  id: string
  type: string // contoh: 'wishlist_delay_ended'
  title?: string
  message?: string
  [key: string]: unknown
}

// paginator Laravel (hanya field yang dipakai)
export interface Paginated<T> {
  current_page: number
  data: T[]
  per_page: number
  total: number
  last_page: number
}
