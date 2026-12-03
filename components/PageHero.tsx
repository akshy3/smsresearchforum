import { ReactNode } from 'react'

interface PageHeroProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  /** Hide the description on phones to keep the header short */
  hideDescriptionOnMobile?: boolean
  className?: string
  children?: ReactNode
}

// The navy-and-gold page header shared by the main pages, matching the update pages
export default function PageHero({
  eyebrow = 'SMS Research Forum',
  title,
  description,
  hideDescriptionOnMobile = false,
  className = '',
  children,
}: PageHeroProps) {
  return (
    <section
      className={`from-navy-950 via-navy-900 to-navy-700 relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br p-6 shadow-lg sm:p-8 ${className}`}
    >
      <div
        aria-hidden="true"
        className="bg-gold-400/20 pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="from-gold-300 via-gold-400 to-gold-600 absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r"
      />
      <p className="text-gold-300 relative text-xs font-semibold tracking-[0.14em] uppercase sm:text-sm">
        {eyebrow}
      </p>
      <h1 className="relative mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p
          className={`relative mt-4 max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base ${
            hideDescriptionOnMobile ? 'hidden sm:block' : ''
          }`}
        >
          {description}
        </p>
      )}
      {children && <div className="relative">{children}</div>}
    </section>
  )
}
