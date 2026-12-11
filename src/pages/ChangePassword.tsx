import { Check, ShieldCheck, Smartphone } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import Input from '../components/ui/Input'
import { useChangePasswordForm } from '../features/profile/hooks/useChangePasswordForm'

const FIELD =
  '!h-12 !rounded-2xl !border-transparent !bg-[#F1F4EF] !px-4 !text-sm'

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
  { icon: Check, text: 'Hindari memakai tanggal lahir, nama, atau kata yang mudah ditebak.' },
  { icon: Check, text: 'Gunakan password berbeda dari akun email atau media sosial lainnya.' },
  { icon: Smartphone, text: 'Anda tetap masuk di perangkat ini setelah password berhasil diperbarui.' },
]

const ChangePassword = () => {
  const f = useChangePasswordForm()

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Profile" />

      <div className="grid items-start gap-5 lg:grid-cols-[1fr_320px]">
        <form
          onSubmit={f.submit}
          noValidate
          aria-busy={f.isSubmitting}
          className="rounded-3xl bg-white p-6 shadow-sm sm:p-8"
        >
          <h2 className="text-lg font-medium text-gray-900">Perbarui Password Akun</h2>
          <p className="mt-1 text-xs leading-relaxed text-gray-600">
            Masukkan password saat ini untuk memverifikasi akun{' '}
            <strong className="font-semibold text-gray-900">{f.email}</strong> sebelum
            membuat password baru.
          </p>

          <hr className="my-5 border-gray-100" />

          <div className="space-y-5">
            <Input
              label="Password Saat Ini"
              type="password"
              placeholder="Masukkan password saat ini"
              autoComplete="current-password"
              autoFocus
              disabled={f.isSubmitting}
              className={FIELD}
              error={f.errors.currentPassword?.message}
              {...f.register('currentPassword')}
            />

            <div>
              <Input
                label="Password Baru"
                type="password"
                placeholder="Buat password baru"
                autoComplete="new-password"
                disabled={f.isSubmitting}
                className={FIELD}
                error={f.errors.newPassword?.message}
                {...f.register('newPassword')}
              />

              <div className="mt-3 flex items-center justify-between text-[11px] text-gray-600">
                <span>Kekuatan password</span>
                <span aria-live="polite" className="font-medium text-gray-900">
                  {f.strengthLabel}
                </span>
              </div>
              <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                <StrengthItem ok={f.okLength} label="Minimal 8 karakter" />
                <StrengthItem ok={f.okCase} label="Huruf besar & huruf kecil" />
                <StrengthItem ok={f.okSymbol} label="Mengandung angka atau simbol" />
              </ul>
            </div>

            <Input
              label="Konfirmasi Password Baru"
              type="password"
              placeholder="Ulangi password baru"
              autoComplete="new-password"
              disabled={f.isSubmitting}
              className={FIELD}
              error={f.errors.confirmPassword?.message}
              {...f.register('confirmPassword')}
            />
          </div>

          {f.serverError && (
            <p role="alert" className="mt-4 text-xs text-red-600">
              {f.serverError}
            </p>
          )}

          <hr className="my-5 border-gray-100" />

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={f.cancel}
              disabled={f.isSubmitting}
              className="cursor-pointer rounded-full border border-gray-200 bg-white px-6 py-2.5 text-xs font-medium text-gray-900 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={f.isSubmitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B3B24] px-6 py-2.5 text-xs font-medium text-white transition hover:bg-[#0F4A2E] disabled:cursor-not-allowed disabled:bg-[#0B3B24]/60"
            >
              {f.isSubmitting ? (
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