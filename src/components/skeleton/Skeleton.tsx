import clsx from 'clsx'
import type { ReactNode } from 'react'

interface BarProps {
  className?: string
}

// blok abu-hijau yang bergerak; ukurannya ditentukan lewat className
export const Skeleton = ({ className }: BarProps) => (
  <div aria-hidden="true" className={clsx('skeleton rounded-full', className)} />
)

interface CardProps {
  children: ReactNode
  className?: string
  roomy?: boolean // padding 24px, default 20px
}

export const SkeletonCard = ({ children, className, roomy }: CardProps) => (
  <div
    className={clsx(
      'rounded-2xl bg-white shadow-sm',
      roomy ? 'p-6' : 'p-5',
      className,
    )}
  >
    {children}
  </div>
)

// pembungkus: pembaca layar membacakannya sebagai "Memuat"
export const SkeletonRegion = ({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) => (
  <div role="status" aria-busy="true" aria-live="polite" className={className}>
    <span className="sr-only">Memuat…</span>
    {children}
  </div>
)