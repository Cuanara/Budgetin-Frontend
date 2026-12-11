import { Check, Eye, EyeOff, ShieldCheck, Smartphone } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/layout/PageHeader'
import { ApiError } from '../services/apiClient'
import { changePassword } from '../services/profileService'
import { useAuthStore } from '../stores/authStore'
import { useBudgetStore } from '../stores/useBudgetStore'

interface PasswordFieldProps {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  autoComplete: string
  disabled?: boolean
  autoFocus?: boolean
}

const PasswordField = ({
  label,
  placeholder,
  value,
  onChange,
  autoComplete,
  disabled,
  autoFocus,
}: PasswordFieldProps) => {
  const id = useId()
  const [visible, setVisible] = useState(false)

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-gray-800">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="h-12 w-full rounded-2xl bg-[#F1F4EF] px-4 pr-12 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:ring-2 focus:ring-[#0B3B24]/30 disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="button"
          aria-label={visible ? 'Sembunyikan password' : 'Tampilkan password'}
          onClick={() => setVisible((v) => !v)}
          className="absolute inset-y-0 right-4 flex cursor-pointer items-center text-gray-900"
        >
          {visible ? <Eye size={18} /> : <EyeOff size={18} />}
        </button>
      </div>
    </div>
  )
}

const hasMixedCase = (v: string) => /[a-z]/.test(v) && /[A-Z]/.test(v)
const hasNumberOrSymbol = (v: string) => /[\d\W_]/.test(v)

const StrengthItem = ({ ok, label }: { ok: boolean; label: string }) => (
  <li className="flex items-center gap-2 text-[11px] text-gray-700">
    <span
      aria-hidden="true"
      className={`grid size-3.5 shrink-0 place-items-center rounded-full border ${
        ok ? 'border-[#0B3B24] bg-[#0B3B24] text-white' : 'border-gray-800 bg-white'
      }`}
    >
      {ok && <Check size={9} strokeWidth={3} />}
    </span>
    {label}
  </li>
)

const TIPS = [
  {
    icon: Check,
    text: 'Hindari memakai tanggal lahir, nama, atau kata yang mudah ditebak.',
  },
  {
    icon: Check,
    text: 'Gunakan password berbeda dari akun email atau media sosial lainnya.',
  },
  {
    icon: Smartphone,
    text: 'Anda tetap masuk di perangkat ini setelah password berhasil diperbarui.',
  },
]

const toMessage = (err: unknown): string => {
  if (err instanceof ApiError) {
    const first = Object.values(err.fieldErrors ?? {})[0]
    const detail = Array.isArray(first) ? first[0] : first
    return detail ?? err.message
  }
  return 'Tidak bisa terhubung ke server. Coba lagi'
}

const ChangePassword = () => {
  const navigate = useNavigate()
  const showToast = useBudgetStore((s) => s.showToast)
  const email = useAuthStore((s) => s.user?.email ?? '')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const okLength = newPassword.length >= 8
  const okCase = hasMixedCase(newPassword)
  const okSymbol = hasNumberOrSymbol(newPassword)
  const score = [okLength, okCase, okSymbol].filter(Boolean).length

  const strengthLabel =
    newPassword.length === 0
      ? 'Belum diisi'
      : score === 3
        ? 'Kuat'
        : score === 2
          ? 'Sedang'
          : 'Lemah'

  const goBack = () => {
    if (submitting) return
    navigate('/profile')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (submitting) return

    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage('Semua kolom wajib diisi')
      return
    }
    if (score < 3) {
      setMessage('Password baru belum memenuhi semua syarat')
      return
    }
    if (newPassword === currentPassword) {
      setMessage('Password baru harus berbeda dari password saat ini')
      return
    }
    if (newPassword !== confirmPassword) {
      setMessage('Konfirmasi password tidak sama')
      return
    }

    setMessage('')
    setSubmitting(true)
    try {
      await changePassword({ currentPassword, newPassword, confirmPassword })
      showToast('Password berhasil diperbarui')
      navigate('/profile')
    } catch (err) {
      setMessage(toMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Profile" />

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_320px]">
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-busy={submitting}
          className="rounded-3xl bg-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="text-lg font-medium text-gray-900">Perbarui Password Akun</h2>
          <p className="mt-1 text-xs leading-relaxed text-gray-600">
            Masukkan password saat ini untuk memverifikasi akun{' '}
            <strong className="font-semibold text-gray-900">{email}</strong> sebelum
            membuat password baru.
          </p>

          <hr className="my-5 border-gray-100" />

          <div className="space-y-5">
            <PasswordField
              label="Password Saat Ini"
              placeholder="Masukkan password saat ini"
              autoComplete="current-password"
              value={currentPassword}
              onChange={setCurrentPassword}
              disabled={submitting}
              autoFocus
            />

            <div>
              <PasswordField
                label="Password Baru"
                placeholder="Buat password baru"
                autoComplete="new-password"
                value={newPassword}
                onChange={setNewPassword}
                disabled={submitting}
              />

              <div className="mt-3 flex items-center justify-between text-[11px] text-gray-600">
                <span>Kekuatan password</span>
                <span aria-live="polite" className="font-medium text-gray-900">
                  {strengthLabel}
                </span>
              </div>
              <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                <StrengthItem ok={okLength} label="Minimal 8 karakter" />
                <StrengthItem ok={okCase} label="Huruf besar & huruf kecil" />
                <StrengthItem ok={okSymbol} label="Mengandung angka atau simbol" />
              </ul>
            </div>

            <PasswordField
              label="Konfirmasi Password Baru"
              placeholder="Ulangi password baru"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={setConfirmPassword}
              disabled={submitting}
            />
          </div>

          {message && (
            <p role="alert" className="mt-4 text-xs text-red-600">
              {message}
            </p>
          )}

          <hr className="my-5 border-gray-100" />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={goBack}
              disabled={submitting}
              className="cursor-pointer rounded-full border border-gray-200 bg-white px-6 py-2.5 text-xs font-medium text-gray-900 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B3B24] px-6 py-2.5 text-xs font-medium text-white transition hover:bg-[#0F4A2E] disabled:cursor-not-allowed disabled:bg-[#0B3B24]/60"
            >
              {submitting ? (
                <>
                  <span
                    aria-hidden="true"
                    className="size-3.5 animate-spin rounded-full border-2 border-white border-t-transparent"
                  />
                  Menyimpan...
                </>
              ) : (
                'Simpan Password'
              )}
            </button>
          </div>
        </form>

        <aside className="rounded-3xl bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#E8F4EC] text-[#0B3B24]">
              <ShieldCheck size={18} />
            </span>
            <div>
              <h3 className="text-sm font-medium text-gray-900">Tips Keamanan</h3>
              <p className="text-[11px] text-gray-500">Lindungi data keuangan Anda</p>
            </div>
          </div>

          <ul className="mt-4 space-y-3">
            {TIPS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5 text-xs text-gray-700">
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-[#0B3B24] text-[#0B3B24]">
                  <Icon size={10} strokeWidth={2.5} />
                </span>
                <span className="leading-relaxed">{text}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}

export default ChangePassword