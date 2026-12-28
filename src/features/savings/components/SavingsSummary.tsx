import { formatRupiah } from '../../../utils/format'

interface Props {
  total: number
  activeCount: number
  reachedCount: number
  goalCount: number
  reachedPercent: number
}

const RADIUS = 26
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const SavingsSummary = ({
  total,
  activeCount,
  reachedCount,
  goalCount,
  reachedPercent,
}: Props) => {
  const offset = CIRCUMFERENCE * (1 - reachedPercent / 100)
  // tiga angka terakhir dibuat abu-abu, sesuai desain
  const [, main, tail = ''] =
    formatRupiah(total).match(/^(.*?)(\.\d{3})?$/) ?? []

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-xs text-gray-500">Total tabungan</p>
        <p className="mt-3 text-4xl font-medium text-gray-900">
          {main}
          <span className="text-gray-400">{tail}</span>
        </p>
        <p className="mt-3">
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
            {activeCount} target aktif
          </span>
        </p>
      </section>

      <section className="flex items-center gap-5 rounded-3xl bg-white p-6 shadow-sm">
        <span className="relative block size-16 shrink-0">
          <svg viewBox="0 0 60 60" className="-rotate-90">
            <circle
              cx="30"
              cy="30"
              r={RADIUS}
              fill="none"
              strokeWidth="6"
              className="stroke-gray-300"
            />
            <circle
              cx="30"
              cy="30"
              r={RADIUS}
              fill="none"
              strokeWidth="6"
              strokeLinecap="round"
              className="stroke-emerald-500"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-medium">
            {reachedPercent}%
          </span>
        </span>
        <div>
          <p className="text-xs text-gray-500">Target tercapai</p>
          <p className="mt-1 text-xl font-medium text-gray-900">
            {reachedCount} dari {goalCount}
          </p>
        </div>
      </section>
    </div>
  )
}

export default SavingsSummary