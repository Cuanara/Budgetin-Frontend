import { ChevronLeft } from 'lucide-react'
import { NotificationItem } from '../features/notifications/components/NotificationItem'
import { useNotificationsPage } from '../features/notifications/hooks/useNotificationsPage'
import { formatToday } from '../utils/format'

const Notifications = () => {
  const { tabs, sections, unread, setActive, markAllAsRead, goBack } =
    useNotificationsPage()

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="hidden text-xs text-gray-500 md:block">{formatToday()}</p>
          <div className="flex flex-col items-start gap-2 md:flex-row md:items-center md:gap-3">
            <button
              type="button"
              aria-label="Kembali"
              onClick={goBack}
              className="order-2 inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-[#0B3B24] transition-colors hover:opacity-80 md:order-1 md:size-9 md:justify-center md:rounded-full md:bg-white md:text-gray-900 md:shadow-sm md:hover:opacity-100"
            >
              <ChevronLeft size={18} />
              <span className="md:hidden">Kembali</span>
            </button>
            <h1 className="order-1 text-2xl font-bold text-[#0B3B24] md:order-2 md:text-3xl">Notifikasi</h1>
          </div>
        </div>

        <button
          type="button"
          onClick={markAllAsRead}
          disabled={unread === 0}
          className="ccursor-pointer self-end rounded-full bg-[#0B3B24] px-4 py-2 text-xs font-medium text-white disabled:cursor-default disabled:opacity-50 md:self-auto md:rounded-xl md:py-2.5"
        >
          Tandai semua dibaca
        </button>
      </header>

      <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            aria-pressed={tab.isActive}
            onClick={() => setActive(tab.label)}
            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium ring-1 ${
              tab.isActive ? "bg-[#0B3B24] text-white ring-[#0B3B24]" : "bg-white text-gray-700 ring-gray-200"
            }`}
          >
            {tab.text}
          </button>
        ))}
      </div>

      {sections.map((section) => (
        <section key={section.label}>
          <h2 className="mb-2 text-[11px] font-semibold uppercase text-gray-500">{section.label}</h2>
          <div className="flex flex-col gap-1 rounded-2xl bg-white p-2 shadow-sm">
            {section.items.map((item) => (
              <NotificationItem key={item.id} item={item} removable />
            ))}
          </div>
        </section>
      ))}

      {sections.length === 0 && (
        <p className='py-10 text-center text-sm text-gray-500'>Tidak ada notifikasi</p>
      )}
    </div>
  );
}

export default Notifications