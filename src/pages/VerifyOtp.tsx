import OtpForm from '../features/auth/components/OtpForm'
import { AUTH_GLOW_RIGHT } from '../features/auth/glow'

export default function VerifyOtp() {
  return (
    <main
      className={`flex min-h-dvh flex-col bg-white px-6 pb-6 pt-16 sm:grid sm:place-items-center sm:py-8 ${AUTH_GLOW_RIGHT}`}
    >
      <OtpForm />
    </main>
  )
}
