import clsx from 'clsx'
import type { ReactNode } from 'react'
import AuthHero from '../features/auth/components/AuthHero'
import { AUTH_GLOW_LEFT, AUTH_GLOW_RIGHT } from '../features/auth/glow'

interface Props {
  children: ReactNode
  reverse?: boolean
}

export default function AuthLayout({ children, reverse = false }: Props) {
  return (
    <div className="grid min-h-dvh lg:h-dvh lg:grid-cols-2 lg:overflow-hidden">
      <AuthHero className={clsx('hidden lg:flex', reverse && 'lg:order-2')} />
      <main
        className={clsx(
          'flex flex-col bg-white px-6 py-8 sm:px-10 lg:overflow-y-auto [@media(max-height:700px)]:py-4',
          reverse ? `${AUTH_GLOW_LEFT} lg:order-1` : AUTH_GLOW_RIGHT,
        )}
      >
        <div className="m-auto w-full max-w-sm">
          <img
            src="/images/responsive.png"
            alt="Budgetin"
            className="mx-auto mb-2 h-20 w-auto lg:hidden"
          />
          {children}
        </div>
      </main>
    </div>
  )
}