import { create } from 'zustand'
import { notificationService } from '../services/notification.service'
import type { AppNotification } from '../types/notification'

// re-export supaya import lama di komponen tetap jalan
export type { AppNotification, NotificationType } from '../types/notification'

interface NotificationState {
  items: AppNotification[]
  unreadCount: number
  loading: boolean
  fetchNotifications: () => Promise<void>
  addIncoming: (notification: AppNotification) => void // dari WebSocket
  markAsRead: (id: string) => Promise<void>
  markAllAsRead: () => Promise<void>
  remove: (id: string) => void // lokal saja, BE belum punya endpoint hapus
}

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  items: [],
  unreadCount: 0,
  loading: false,

  fetchNotifications: async () => {
    set({ loading: true })
    try {
      const [items, unreadCount] = await Promise.all([
        notificationService.list(),
        notificationService.unreadCount(),
      ])
      set({ items, unreadCount })
    } catch {
      // gagal: biarkan data sebelumnya tetap tampil
    } finally {
      set({ loading: false })
    }
  },

  // notifikasi baru dari WebSocket: taruh paling atas, abaikan kalau id sudah ada
  addIncoming: (notification) =>
    set((s) => {
      if (s.items.some((n) => n.id === notification.id)) return s
      return {
        items: [notification, ...s.items],
        unreadCount: s.unreadCount + (notification.read ? 0 : 1),
      }
    }),

  // optimistic update; kalau request gagal, ambil ulang dari server
  markAsRead: async (id) => {
    const target = get().items.find((n) => n.id === id)
    if (!target || target.read) return

    set((s) => ({
      items: s.items.map((n) => (n.id === id ? { ...n, read: true } : n)),
      unreadCount: Math.max(0, s.unreadCount - 1),
    }))
    try {
      await notificationService.markAsRead(id)
    } catch {
      await get().fetchNotifications()
    }
  },

  markAllAsRead: async () => {
    if (get().unreadCount === 0 && get().items.every((n) => n.read)) return

    set((s) => ({
      items: s.items.map((n) => ({ ...n, read: true })),
      unreadCount: 0,
    }))
    try {
      await notificationService.markAllAsRead()
    } catch {
      await get().fetchNotifications()
    }
  },

  remove: (id) =>
    set((s) => {
      const target = s.items.find((n) => n.id === id)
      return {
        items: s.items.filter((n) => n.id !== id),
        unreadCount:
          target && !target.read ? Math.max(0, s.unreadCount - 1) : s.unreadCount,
      }
    }),
}))
