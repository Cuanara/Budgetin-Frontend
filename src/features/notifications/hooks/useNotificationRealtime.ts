import { useEffect } from 'react'
import { fromBroadcast } from '../../../services/notification.service'
import { useAuthStore } from '../../../stores/authStore'
import { useNotificationStore } from '../../../stores/notificationStore'
import type { BroadcastNotificationPayload } from '../../../types/notification'
import { connectEcho, disconnectEcho } from '../../../utils/echo'

// Pasang SEKALI di DashboardLayout: satu koneksi WebSocket selama user di dashboard.
export function useNotificationRealtime() {
  const token = useAuthStore((s) => s.token)
  const userId = useAuthStore((s) => s.user?.id)
  const addIncoming = useNotificationStore((s) => s.addIncoming)
  const fetchNotifications = useNotificationStore((s) => s.fetchNotifications)

  useEffect(() => {
    if (!token) return

    // data awal (yang sudah ada sebelum koneksi terbuka)
    void fetchNotifications()

    if (!userId) return

    const echo = connectEcho(token)

    echo
      .private(`App.Models.User.${userId}`)
      .notification((payload: BroadcastNotificationPayload) => {
        addIncoming(fromBroadcast(payload))
      })

    // koneksi putus lalu tersambung lagi: ambil ulang supaya tidak ada yang terlewat
    const connection = echo.connector.pusher.connection
    let firstConnect = true
    const onConnected = () => {
      if (firstConnect) {
        firstConnect = false
        return
      }
      void fetchNotifications()
    }
    connection.bind('connected', onConnected)

    return () => {
      connection.unbind('connected', onConnected)
      disconnectEcho()
    }
  }, [token, userId, addIncoming, fetchNotifications])
}
