import clsx from 'clsx'
import { CalendarDays, ChevronDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface Props {
  value: number
  years: readonly number[]
  onChange: (year: number) => void
}

const YearSelect = ({ value, years, onChange }: Props) => {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Pilih tahun, saat ini ${value}`}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-[#E8F4EC] px-3.5 py-2 text-xs font-semibold text-[#0B3B24] outline-none transition hover:bg-[#DCEEE2] focus-visible:ring-2 focus-visible:ring-[#0B3B24]/40"
      >
        <CalendarDays size={14} className="text-[#0B6B4A]" aria-hidden="true" />
        {value}
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={clsx('transition', open && 'rotate-180')}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Daftar tahun"
          className="absolute right-0 z-20 mt-2 min-w-[96px] rounded-2xl bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
        >
          {years.map((year) => (
            <li key={year} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={year === value}
                onClick={() => {
                  onChange(year)
                  setOpen(false)
                }}
                className={clsx(
                  'w-full cursor-pointer rounded-lg px-3 py-2 text-left text-xs outline-none transition',
                  year === value
                    ? 'bg-[#E8F4EC] font-semibold text-[#0B3B24]'
                    : 'text-gray-700 hover:bg-gray-50',
                )}
              >
                {year}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default YearSelect
