import clsx from 'clsx'
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { FIELD_BASE, fieldTone } from './fieldStyles'

interface Props {
  label: string
  value: string // YYYY-MM-DD
  onChange: (value: string) => void
  required?: boolean
  error?: string
  // Rentang yang disorot hijau muda di kalender (opsional, format YYYY-MM-DD)
  rangeFrom?: string
  rangeTo?: string
}

const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]
const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
]
const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

const pad = (n: number) => String(n).padStart(2, '0')
const toIso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`

const parseIso = (value: string) => {
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  return m ? { y: Number(m[1]), m: Number(m[2]) - 1, d: Number(m[3]) } : null
}

const NAV_BUTTON =
  'grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl bg-emerald-50 text-[#0B3B24] transition hover:bg-emerald-100'

const DatePicker = ({
  label,
  value,
  onChange,
  required,
  error,
  rangeFrom,
  rangeTo,
}: Props) => {
  const now = new Date()
  const today = toIso(now.getFullYear(), now.getMonth(), now.getDate())
  const selected = parseIso(value)

  const [open, setOpen] = useState(false)
  const [view, setView] = useState<'days' | 'months'>('days')
  const [viewYear, setViewYear] = useState(selected?.y ?? now.getFullYear())
  const [viewMonth, setViewMonth] = useState(selected?.m ?? now.getMonth())

  const rootRef = useRef<HTMLDivElement>(null)
  const buttonId = useId()
  const popupId = useId()

  useEffect(() => {
    if (!open) return

    const handlePointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    // Esc menutup kalender saja, tidak ikut menutup modal di belakangnya
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointer)
    document.addEventListener('keydown', handleKey, true)
    return () => {
      document.removeEventListener('mousedown', handlePointer)
      document.removeEventListener('keydown', handleKey, true)
    }
  }, [open])

  const toggle = () => {
    if (!open) {
      const base = parseIso(value)
      setViewYear(base?.y ?? now.getFullYear())
      setViewMonth(base?.m ?? now.getMonth())
      setView('days')
    }
    setOpen((o) => !o)
  }

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1)
    setViewYear(d.getFullYear())
    setViewMonth(d.getMonth())
  }

  // 6 minggu, mulai Senin
  const offset = (new Date(viewYear, viewMonth, 1).getDay() + 6) % 7
  const cells = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(viewYear, viewMonth, 1 - offset + i)
    return {
      iso: toIso(d.getFullYear(), d.getMonth(), d.getDate()),
      day: d.getDate(),
      inMonth: d.getMonth() === viewMonth,
    }
  })

  const heading = selected
    ? `${DAY_NAMES[new Date(selected.y, selected.m, selected.d).getDay()]}, ${selected.d} ${MONTHS_SHORT[selected.m]} ${selected.y}`
    : 'Pilih tanggal'

  const display = selected
    ? `${selected.d} ${MONTHS[selected.m]} ${selected.y}`
    : 'Pilih tanggal'

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor={buttonId} className="mb-1.5 block text-xs font-medium text-gray-700">
        {label}
        {required && <span className="text-danger">*</span>}
      </label>

      <button
        id={buttonId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={popupId}
        aria-invalid={Boolean(error)}
        onClick={toggle}
        className={clsx(
          'flex h-[58px] items-center justify-between text-left',
          FIELD_BASE,
          fieldTone(Boolean(error)),
        )}
      >
        <span className={selected ? 'text-[#0F1F17]' : 'text-gray-400'}>{display}</span>
        <CalendarDays className="size-4 shrink-0 text-gray-500" aria-hidden="true" />
      </button>

      {open && (
        <div
          id={popupId}
          role="dialog"
          aria-label="Pilih tanggal"
          className="absolute left-0 z-30 mt-2 w-full max-w-[320px] rounded-3xl border border-line bg-white p-5 shadow-xl"
        >
          {view === 'days' ? (
            <>
              <p className="text-2xl font-semibold text-[#0F1F17]">{heading}</p>
              <hr className="my-4 border-gray-100" />

              <div className="flex items-center justify-between gap-2">
                <button type="button" aria-label="Bulan sebelumnya" onClick={() => shiftMonth(-1)} className={NAV_BUTTON}>
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setView('months')}
                  className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#0F1F17]"
                >
                  {MONTHS[viewMonth]} {viewYear}
                  <ChevronDown size={14} aria-hidden="true" />
                </button>
                <button type="button" aria-label="Bulan berikutnya" onClick={() => shiftMonth(1)} className={NAV_BUTTON}>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-7 gap-1.5 text-center">
                {WEEKDAYS.map((w) => (
                  <span key={w} className="py-1 text-[11px] text-gray-500">{w}</span>
                ))}

                {cells.map((c) => {
                  const isSelected = c.iso === value
                  // Hijau muda hanya untuk tanggal di dalam rentang Dari-Sampai
                  const inRange = Boolean(
                    rangeFrom && rangeTo && c.iso >= rangeFrom && c.iso <= rangeTo,
                  )
                  return (
                    <button
                      key={c.iso}
                      type="button"
                      onClick={() => {
                        onChange(c.iso)
                        setOpen(false)
                      }}
                      aria-pressed={isSelected}
                      className={clsx(
                        'grid aspect-square cursor-pointer place-items-center rounded-xl text-sm transition',
                        isSelected
                          ? 'bg-black font-semibold text-white'
                          : inRange
                            ? 'bg-emerald-50 text-[#0F1F17] hover:bg-emerald-100'
                            : c.inMonth
                              ? 'text-[#0F1F17] hover:bg-gray-50'
                              : 'text-gray-300 hover:bg-gray-50',
                        c.iso === today && !isSelected && 'ring-2 ring-black',
                      )}
                    >
                      {c.day}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <button type="button" aria-label="Tahun sebelumnya" onClick={() => setViewYear((y) => y - 1)} className={NAV_BUTTON}>
                  <ChevronLeft size={16} />
                </button>
                <span className="text-sm font-semibold text-[#0F1F17]">{viewYear}</span>
                <button type="button" aria-label="Tahun berikutnya" onClick={() => setViewYear((y) => y + 1)} className={NAV_BUTTON}>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {MONTHS_SHORT.map((name, i) => {
                  const active = i === viewMonth
                  return (
                    <button
                      key={name}
                      type="button"
                      onClick={() => {
                        setViewMonth(i)
                        setView('days')
                      }}
                      aria-pressed={active}
                      className={clsx(
                        'cursor-pointer rounded-xl py-3 text-sm transition',
                        active
                          ? 'bg-black font-semibold text-white'
                          : 'text-gray-700 hover:bg-gray-50',
                      )}
                    >
                      {name}
                    </button>
                  )
                })}
              </div>
            </>
          )}
        </div>
      )}

      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </div>
  )
}

export default DatePicker