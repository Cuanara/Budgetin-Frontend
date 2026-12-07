import { Clock, CircleAlert, Link2Off, WifiOff } from 'lucide-react'
import CodeIllustration from './CodeIllustration'
import ErrorState from './ErrorState'
import WalletIllustration from './WalletIllustration'

const ICON = 'size-5'
const reload = () => window.location.reload()

interface RetryProps {
  onRetry?: () => void
}

export const InvalidLinkState = ({
  onResend,
}: {
  onResend?: () => void
}) => (
  <ErrorState
    visual={<WalletIllustration icon={<Link2Off className={ICON} />} />}
    title="Link tidak valid atau kedaluwarsa"
    description="Minta link baru untuk melanjutkan."
    primary={{ label: 'Kirim ulang link', onClick: onResend }}
  />
)

export const LoadFailedState = ({ onRetry = reload }: RetryProps) => (
  <ErrorState
    visual={<WalletIllustration icon={<CircleAlert className={ICON} />} />}
    title="Gagal memuat data"
    description="Terjadi kesalahan saat mengambil data. Coba lagi sebentar lagi."
    primary={{ label: 'Coba Lagi', onClick: onRetry }}
    secondary={{ label: 'Kembali ke Dashboard', to: '/dashboard' }}
  />
)

export const SessionExpiredState = () => (
  <ErrorState
    visual={<WalletIllustration icon={<Clock className={ICON} />} />}
    title="Sesi kamu telah berakhir"
    description="Demi keamanan, silakan masuk lagi untuk melanjutkan."
    primary={{ label: 'Masuk Kembali', to: '/login' }}
  />
)

export const MaintenanceState = ({
  eta = '02.00 WIB',
  statusUrl,
  onRetry = reload,
}: RetryProps & { eta?: string; statusUrl?: string }) => (
  <ErrorState
    visual={<WalletIllustration icon={<Clock className={ICON} />} />}
    badge={`Perkiraan selesai ${eta}`}
    title="Sedang dalam pemeliharaan"
    description="Budgetin sedang kami perbarui supaya lebih baik. Datamu tetap aman."
    primary={{ label: 'Coba Lagi', onClick: onRetry }}
    secondary={statusUrl ? { label: 'Lihat status', href: statusUrl } : undefined}
  />
)

export const OfflineState = ({ onRetry = reload }: RetryProps) => (
  <ErrorState
    visual={<WalletIllustration icon={<WifiOff className={ICON} />} />}
    title="Koneksi internet terputus"
    description="Periksa koneksimu lalu coba lagi."
    primary={{ label: 'Coba Lagi', onClick: onRetry }}
  />
)

export const ServerErrorState = ({
  onRetry = reload,
  supportUrl,
}: RetryProps & { supportUrl?: string }) => (
  <ErrorState
    visual={<CodeIllustration code="500" />}
    title="Ada gangguan di sisi kami"
    description="Kami sedang memperbaikinya. Coba lagi dalam beberapa menit."
    primary={{ label: 'Muat Ulang', onClick: onRetry }}
    secondary={
      supportUrl ? { label: 'Hubungi Bantuan', href: supportUrl } : undefined
    }
    footnote="Kode error: 500"
  />
)

export const ForbiddenState = ({
  onSwitchAccount,
}: {
  onSwitchAccount?: () => void
}) => (
  <ErrorState
    visual={<CodeIllustration code="403" />}
    title="Kamu tidak punya akses"
    description="Akunmu belum punya izin untuk membuka halaman ini."
    primary={{ label: 'Kembali ke Dashboard', to: '/dashboard' }}
    secondary={
      onSwitchAccount
        ? { label: 'Ganti akun', onClick: onSwitchAccount }
        : { label: 'Ganti akun', to: '/login' }
    }
  />
)