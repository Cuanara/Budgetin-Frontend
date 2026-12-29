import { Mail } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import Button from '../../../components/ui/Button'
import { useOtpForm } from '../hooks/useOtpForm'
import OtpInput from './OtpInput'

// Prototype menulis 5 menit, tetapi email OTP dari BE saat ini menyebut 10 menit.
// Samakan angka ini dengan BE.
const OTP_VALID_MINUTES = 10

export default function OtpForm() {
  const {
    email,
    digits,
    changeDigits,
    error,
    isComplete,
    isSubmitting,
    isResending,
    canResend,
    countdownLabel,
    submit,
    resend,
  } = useOtpForm()

  // Dibuka langsung tanpa lewat Register → tidak ada email
  if (!email) return <Navigate to="/register" replace />

  return (
    <div className="mx-auto flex w-full max-w-md flex-col rounded-3xl bg-white p-5 shadow-xl sm:p-9">
      <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-100 text-primary">
        <Mail className="size-6" />
      </div>

      <h2 className="mt-4 text-center text-2xl font-extrabold text-primary">Cek email kamu</h2>
      <p className="mt-2 text-center text-xs leading-relaxed text-muted">
        Kami kirim kode 6 digit ke{' '}
        <strong className="text-gray-900">{email}</strong>. Masukkan kodenya di bawah untuk lanjut.
      </p>

      <div className="mt-6">
        <OtpInput
          digits={digits}
          onChange={changeDigits}
          invalid={!!error}
          disabled={isSubmitting}
        />
        {error && <p className="mt-3 text-center text-xs text-danger">{error}</p>}
      </div>

      <div className="mt-8 [&_button:disabled]:bg-[#9FB3AB] [&_button:disabled]:opacity-100">
        <Button type="button" onClick={submit} disabled={!isComplete} loading={isSubmitting}>
          Verifikasi
        </Button>
      </div>

      <div className="mt-5 text-center text-xs text-muted">
        <p>
          Belum dapat kode?{' '}
          {canResend ? (
            <span className="font-medium text-gray-900">Kirim ulang sekarang</span>
          ) : (
            <>
              Kirim ulang dalam{' '}
              <span className="font-bold text-gray-900">{countdownLabel}</span>
            </>
          )}
        </p>
        <button
          type="button"
          onClick={resend}
          disabled={!canResend || isResending}
          className="mt-3 text-xs font-semibold text-primary hover:underline disabled:cursor-not-allowed disabled:font-medium disabled:text-muted disabled:no-underline"
        >
          Kirim ulang
        </button>
      </div>

      <p className="mt-5 border-t border-line pt-4 text-center text-[11px] leading-relaxed text-muted">
        Kode berlaku {OTP_VALID_MINUTES} menit. Jangan bagikan kode ini ke siapa pun,
        termasuk ke tim Budgetin.
      </p>
    </div>
  )
}