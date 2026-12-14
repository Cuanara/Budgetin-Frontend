import { Check } from 'lucide-react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function VerifySuccess() {
  const navigate = useNavigate()
  const location = useLocation()
  const verified = (location.state as { verified?: boolean } | null)?.verified

  // Dibuka langsung tanpa lewat verifikasi OTP → kembali ke login
  if (!verified) return <Navigate to="/login" replace />

  return (
    <main className="flex min-h-dvh flex-col bg-white px-6 pb-6 pt-16 sm:grid sm:place-items-center sm:bg-linear-to-tr sm:from-white sm:via-white sm:to-[#c9f2dc] sm:py-8">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center text-center sm:flex-none sm:rounded-3xl sm:bg-white sm:p-8 sm:shadow-xl">
        <div className="grid size-14 place-items-center rounded-full bg-emerald-500 text-white">
          <Check className="size-6" />
        </div>

        <h2 className="mt-4 text-2xl font-extrabold text-primary">
          Verifikasi berhasil
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
          Email kamu sudah terverifikasi. Silakan masuk untuk mulai memakai
          Budgetin.
        </p>

        <div className="mt-6 w-full">
          <Button
            type="button"
            onClick={() => navigate('/login', { replace: true })}
          >
            Masuk
          </Button>
        </div>
      </div>
    </main>
  )
}
