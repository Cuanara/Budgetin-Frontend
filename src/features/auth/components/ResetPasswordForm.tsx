import { Check } from 'lucide-react'
import { Navigate, useNavigate } from 'react-router-dom'
import Alert from '../../../components/ui/Alert'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import { useResetPasswordForm } from '../hooks/useResetPasswordForm'
import OtpInput from './OtpInput'

export default function ResetPasswordForm() {
  const navigate = useNavigate()
  const {
    email,
    digits,
    changeDigits,
    otpError,
    register,
    submit,
    isSubmitting,
    serverError,
    isDone,
    hasEmail,
    isResending,
    canResend,
    countdownLabel,
    resend,
    passwordError,
    confirmPasswordError,
  } = useResetPasswordForm()

  // Dibuka tanpa token/email dari tautan email
  if (!hasEmail && !isDone) return <Navigate to="/forgot-password" replace />

  if (isDone) {
    return (
      <div className="mx-auto w-full max-w-sm text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-500 text-white">
          <Check className="size-6" />
        </div>
        <h2 className="mt-4 text-2xl font-extrabold">Password diperbarui</h2>
        <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
          Password barumu sudah aktif. Silakan masuk dengan password baru.
        </p>
        <div className="mt-6">
          <Button type="button" onClick={() => navigate('/login', { replace: true })}>
            Masuk
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-center text-2xl font-extrabold sm:text-3xl lg:text-left lg:text-4xl">Reset password</h2>
      <p className="mt-2 text-center text-xs text-muted sm:text-sm lg:text-left">
        Masukkan kode OTP 6 digit yang dikirim ke <strong className="text-gray-900">{email}</strong> beserta password barumu.
      </p>

      <form onSubmit={submit} noValidate className="mt-6 space-y-5 sm:mt-8">
        {serverError && <Alert message={serverError} />}

        <div>
          <label className="mb-2 block text-xs font-medium text-gray-900">Kode OTP</label>
          <OtpInput digits={digits} onChange={changeDigits} invalid={!!otpError} disabled={isSubmitting} />
          {otpError && <p className="mt-2 text-center text-xs text-danger">{otpError}</p>}
          <div className="mt-2 flex items-center justify-between text-xs text-muted">
            <span>{canResend ? "Belum dapat kode?" : `Kirim ulang dalam ${countdownLabel}`}</span>
            <button
              type="button"
              onClick={resend}
              disabled={!canResend || isResending}
              className="font-semibold text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-50 disabled:no-underline"
            >
              Kirim ulang
            </button>
          </div>
        </div>

        <Input
          label="Password baru"
          type="password"
          placeholder="Minimal 8 karakter (huruf & angka)"
          autoComplete="new-password"
          error={passwordError}
          {...register("password")}
        />

        <Input
          label="Ulangi password"
          type="password"
          placeholder="Ketik ulang password"
          autoComplete="new-password"
          error={confirmPasswordError}
          {...register("confirmPassword")}
        />

        <Button type="submit" loading={isSubmitting}>
          Simpan password
        </Button>
      </form>
    </div>
  );
}