import OtpForm from '../features/auth/components/OtpForm'
import { AUTH_GLOW_RIGHT } from '../features/auth/glow'

export default function VerifyOtp() {
  return (
    <main
      className={`grid min-h-dvh place-items-center bg-white px-6 py-8 ${AUTH_GLOW_RIGHT}`}
    >
      <OtpForm />
    </main>
  )
}
