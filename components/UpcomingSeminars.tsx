'use client'

import { useEffect, useState } from 'react'
import Link from '@/components/Link'
import { formatEventDate, googleCalendarUrl } from '@/lib/events'
import { SEMINAR_KIND_LABEL } from '@/lib/seminarInput'
import { type PublicSeminar, seminarCalendarEvent } from '@/lib/seminarCalendar'

// Published PhD seminars from today onwards, loaded in the browser so the list
// stays current without a redeploy. `limit` shows only the soonest few (home page).
export default function UpcomingSeminars({ limit }: { limit?: number }) {
  const [seminars, setSeminars] = useState<PublicSeminar[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch('/api/seminars')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setSeminars)
      .catch(() => setFailed(true))
  }, [])

  const isHome = limit !== undefined
  if (isHome && (!seminars || seminars.length === 0)) return null

  const shown = seminars ? (limit ? seminars.slice(0, limit) : seminars) : []

  return (
    <section aria-label="Upcoming PhD seminars" className={isHome ? 'px-4 pt-10 md:px-10' : ''}>
      {isHome && (
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-gold-700 dark:text-gold-300 text-sm font-semibold tracking-[0.14em] uppercase">
              School of Management Studies
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Upcoming PhD seminars
            </h2>
          </div>
          <Link
            href="/seminars"
            className="text-navy-800 hover:text-gold-700 dark:text-gold-300 text-sm font-semibold"
          >
            All seminars &rarr;
          </Link>
        </div>
      )}

      {!isHome && seminars === null && !failed && (
        <p className="text-sm text-slate-500 dark:text-gray-400">Loading seminars…</p>
      )}
      {!isHome && failed && (
        <p className="text-sm text-slate-500 dark:text-gray-400">
          Seminars could not be loaded right now. Please try again later.
        </p>
      )}
      {!isHome && seminars?.length === 0 && (
        <div className="border-gold-200 from-gold-50 rounded-2xl border bg-gradient-to-b to-white px-5 py-10 text-center shadow-sm dark:border-gray-700 dark:from-gray-900 dark:to-gray-900">
          <div className="bg-navy-900 text-gold-300 mx-auto flex h-12 w-12 items-center justify-center rounded-full">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 11h18" />
            </svg>
          </div>
          <h2 className="text-navy-900 mt-4 text-xl font-semibold dark:text-white">
            No seminars scheduled right now
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-gray-300">
            New pre-synopsis seminars and open defences appear here as soon as they are announced.
            Meanwhile, catch up on the latest from the forum.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-2 sm:inline-flex sm:grid-cols-none sm:gap-3">
            <Link
              href="/updates"
              className="bg-navy-900 hover:bg-navy-800 inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold text-white transition"
            >
              See latest updates
            </Link>
            <a
              href="https://www.instagram.com/smsresearchforum"
              target="_blank"
              rel="noopener noreferrer"
              className="border-navy-200 text-navy-800 hover:bg-navy-50 inline-flex min-h-11 items-center justify-center rounded-lg border bg-white px-5 text-sm font-semibold transition dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      )}

      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {shown.map((s) => {
          const details = [s.date && formatEventDate(s.date), s.time, s.venue].filter(Boolean)
          return (
            <li
              key={s.id}
              id={`seminar-${s.id}`}
              className="border-l-gold-400 rounded-2xl border border-l-[6px] border-slate-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <p className="text-gold-700 dark:text-gold-300 text-xs font-semibold tracking-[0.14em] uppercase">
                {SEMINAR_KIND_LABEL[s.kind] ?? 'PhD seminar'}
              </p>
              <h3 className="mt-2 text-lg leading-snug font-semibold text-slate-900 dark:text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-gray-200">
                {s.scholar}
                {s.guide && (
                  <span className="text-slate-500 dark:text-gray-400"> · Guide: {s.guide}</span>
                )}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-gray-300">
                {details.join(' · ')}
              </p>
              <div className="mt-3 flex flex-wrap gap-3 text-sm font-medium">
                {s.meetingLink && (
                  <a
                    href={s.meetingLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-navy-800 hover:text-gold-700 dark:text-gold-300"
                  >
                    Join online
                  </a>
                )}
                {s.date && (
                  <>
                    <a
                      href={googleCalendarUrl(seminarCalendarEvent(s))}
                      target="_blank"
                      rel="noreferrer"
                      className="text-navy-800 hover:text-gold-700 dark:text-gold-300"
                    >
                      Google Calendar
                    </a>
                    <a
                      href={`/api/seminars/${s.id}/ics`}
                      className="text-navy-800 hover:text-gold-700 dark:text-gold-300"
                    >
                      Apple / Outlook
                    </a>
                  </>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
