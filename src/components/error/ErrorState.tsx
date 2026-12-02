import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export interface ErrorAction {
  label: string
  onClick?: () => void
  to?: string // pindah halaman di dalam aplikasi
  href?: string // tautan luar
}

interface Props {
  visual: ReactNode
  title: string
  description: string
  badge?: string
  primary?: ErrorAction
  secondary?: ErrorAction
  footnote?: string
}

const PRIMARY =
  'inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-[#12392A] px-7 text-sm font-semibold text-white transition hover:bg-[#0B2A1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12392A]'

const SECONDARY =
  'cursor-pointer text-xs font-semibold text-[#12392A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12392A]'

const ActionItem = ({
  action,
  className,
}: {
  action: ErrorAction
  className: string
}) => {
  if (action.to) {
    return (
      <Link to={action.to} className={className}>
        {action.label}
      </Link>
    )
  }

  if (action.href) {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noreferrer"
        className={className}
      >
        {action.label}
      </a>
    )
  }

  return (
    <button type="button" onClick={action.onClick} className={className}>
      {action.label}
    </button>
  )
}

const ErrorState = ({
  visual,
  title,
  description,
  badge,
  primary,
  secondary,
  footnote,
}: Props) => (
  <main className="flex min-h-screen flex-col items-center justify-center bg-linear-to-b from-[#D6EEDF] via-[#EEF8F2] to-white px-6 py-10 text-center">
    {visual}

    <div className="mt-8 flex flex-col items-center">
      {badge && (
        <span className="mb-3 rounded-full bg-[#D3E8DC] px-3.5 py-1.5 text-xs font-semibold text-[#12392A]">
          {badge}
        </span>
      )}

      <h1 className="text-2xl font-extrabold tracking-tight text-[#0F2A1D]">
        {title}
      </h1>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5F7A6C]">
        {description}
      </p>

      {primary && (
        <div className="mt-6">
          <ActionItem action={primary} className={PRIMARY} />
        </div>
      )}

      {secondary && (
        <div className="mt-5">
          <ActionItem action={secondary} className={SECONDARY} />
        </div>
      )}

      {footnote && (
        <p className="mt-5 text-xs text-[#7D9488]">{footnote}</p>
      )}
    </div>
  </main>
)

export default ErrorState