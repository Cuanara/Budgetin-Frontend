import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

declare global {
  interface Window {
    Pusher: typeof Pusher
  }
}
window.Pusher = Pusher

let echo: Echo<'reverb'> | null = null

// token JWT dikirim saat otorisasi channel privat (POST {API}/broadcasting/auth)
export function connectEcho(token: string): Echo<'reverb'> {
  disconnectEcho()

  const scheme = import.meta.env.VITE_REVERB_SCHEME || 'http'
  const port = Number(import.meta.env.VITE_REVERB_PORT) || 8080
  const host = import.meta.env.VITE_REVERB_HOST || 'localhost'
  const key = import.meta.env.VITE_REVERB_APP_KEY

  if (!key) {
    console.error('VITE_REVERB_APP_KEY kosong. Isi di file .env lalu restart npm run dev.')
  }

  echo = new Echo({
    broadcaster: 'reverb',
    key,
    wsHost: host,
    wsPort: port,
    wssPort: port,
    forceTLS: scheme === 'https',
    enabledTransports: ['ws', 'wss'],
    authEndpoint: `${import.meta.env.VITE_API_URL}/broadcasting/auth`,
    auth: {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    },
  })

  return echo
}

export function disconnectEcho() {
  echo?.disconnect()
  echo = null
}