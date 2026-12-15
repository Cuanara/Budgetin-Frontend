import { Check } from 'lucide-react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../components/ui/Button'
import AuthLayout from '../layouts/AuthLayout'

export default function VerifySuccess() {
  const navigate = useNavigate()
  const location = useLocation()
  const verified = (location.state as { verified?: boolean } | null)?.verified

  // Dibuka langsung tanpa lewat verifikasi OTP → kembali ke login
  if (!verified) return <Navigate to="/login" replace />

  return (
    <AuthLayout>
      <div className="mx-auto w-full max-w-sm text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-500 text-white">
          <Check className="size-6" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold">Verifikasi berhasil</h2>
        <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
          Akun kamu sudah terverifikasi dengan aman.
        </p>
        <div className="mt-6">
          <Button
            type="button"
            onClick={() => navigate('/login', { replace: true })}
          >
            Masuk
          </Button>
        </div>
      </div>
    </AuthLayout>
  )
}
