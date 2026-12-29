import clsx from 'clsx'
import { User as UserIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { NAV_ITEMS } from '../../constants/navigation'
import { NotificationBell } from '../../features/notifications/components/NotificationBell'
import { formatToday } from '../../utils/format'

interface Props {
  title: ReactNode
  action?: ReactNode // tombol aksi di kanan judul (mis. "+ Tambah transaksi")
}

const PageHeader = ({ title, action }: Props) => {
  const { pathname } = useLocation()

  // sub-halaman (mis. /wishlist/archive) ikut ikon menu induknya
  const navItem = NAV_ITEMS.find(
    ({ path }) => pathname === path || pathname.startsWith(`${path}/`),
  )
  // Profile tidak ada di menu sidebar, jadi pakai ikon user
  const Icon = navItem?.icon ?? (pathname === '/profile' ? UserIcon : null)

  return (
    <header>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-gray-500">{formatToday()}</p>
          <h1 className="flex items-center gap-2 text-2xl font-semibold text-[#0B3B24] sm:gap-2.5 sm:text-3xl">
            {Icon && (
              <Icon aria-hidden="true" className="size-6 shrink-0 sm:size-7" />
            )}
            <span className="truncate">{title}</span>
          </h1>
        </div>
        <div
          className={clsx(
            'flex items-center gap-3',
            action ? 'w-full sm:w-auto' : 'shrink-0',
          )}
        >
          {action}
          {/* Desktop saja: di HP, bell ada di DashboardLayout */}
          <div className="hidden md:block">
            <NotificationBell />
          </div>
        </div>
      </div>
    </header>
  )
}

export default PageHeader