'use client'

import { useEffect, useState } from 'react'

interface RegisterCtaProps {
  href: string
  /** Last day to register (YYYY-MM-DD); the buttons hide once it has passed */
  registerBy?: string
}

// Open until the end of the registerBy day in India (the forum's time zone)
const isOpen = (registerBy?: string) =>
  !registerBy || Date.now() < new Date(`${registerBy.slice(0, 10)}T23:59:59+05:30`).getTime()

/**
 * A Register button for the event card, plus a bar that stays at the bottom of the
 * screen on phones so the registration link is always one tap away.
 */
export default function RegisterCta({ href, registerBy }: RegisterCtaProps) {
  // Decided in the visitor's browser, so the buttons disappear after the deadline
  // without waiting for a new deploy
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(isOpen(registerBy)), [registerBy])

  if (!open) return null

  const deadline = registerBy
    ? new Date(`${registerBy.slice(0, 10)}T12:00:00+05:30`).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      })
    : null

  return (
    <>
      {/* Wider screens: an inline button (phones get the bottom bar below instead) */}
      <div className="mb-4 hidden flex-wrap items-center gap-3 sm:flex">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gold-400 text-navy-950 hover:bg-gold-300 inline-flex min-h-11 items-center justify-center rounded-lg px-5 py-2 text-sm font-bold shadow-sm transition"
        >
          Register now &rarr;
        </a>
        {deadline && (
          <span className="text-sm font-medium text-slate-600 dark:text-gray-300">
            Registration closes {deadline}
          </span>
        )}
      </div>

      {/* Phones only: a bar fixed to the bottom of the screen. The page adds bottom padding
          (body:has(.register-bar) in css/tailwind.css) so the bar never hides the end of the page */}
      <div className="register-bar bg-navy-950/95 fixed inset-x-0 bottom-0 z-50 border-t border-white/10 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:hidden">
        <div className="flex items-center gap-3">
          {deadline && (
            <p className="min-w-0 flex-1 text-xs leading-tight text-white/80">
              <span className="text-gold-300 block font-semibold">Registration open</span>
              Closes {deadline}
            </p>
          )}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`bg-gold-400 text-navy-950 active:bg-gold-300 inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-bold ${
              deadline ? '' : 'w-full'
            }`}
          >
            Register now &rarr;
          </a>
        </div>
      </div>
    </>
  )
}
