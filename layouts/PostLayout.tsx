import { ReactNode } from 'react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Updates, Authors } from 'contentlayer/generated'
import Link from '@/components/Link'
import SectionContainer from '@/components/SectionContainer'
import { slug as slugify } from 'github-slugger'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'
import Comments from '@/components/Comments'
import EventDate from '@/components/EventDate'
import EventActions from '@/components/EventActions'
import RegisterCta from '@/components/RegisterCta'
import { formatEventDate } from '@/lib/events'

const postDateTemplate: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Updates>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, next, prev, children }: LayoutProps) {
  const {
    path,
    slug,
    date,
    title,
    tags,
    eventDate,
    eventEndDate,
    eventTime,
    eventMode,
    eventLink,
    eventSpeakers,
    registerLink,
    registerBy,
    summary,
  } = content
  const basePath = path.split('/')[0]
  const actions = {
    title,
    url: `${siteMetadata.siteUrl}/${path}`,
    summary,
    eventDate,
    eventEndDate,
    eventTime,
    eventMode,
    eventLink,
    icsHref: eventDate ? `/calendar/${slug}.ics` : undefined,
  }

  return (
    <SectionContainer>
      <ScrollTopAndComment />
      <article>
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <header className="from-navy-950 via-navy-900 to-navy-700 relative overflow-hidden rounded-2xl bg-gradient-to-br p-6 text-center shadow-lg sm:p-10">
            {/* Soft gold glow and a thin gold rule, echoing the SMS logo */}
            <div
              aria-hidden="true"
              className="bg-gold-400/20 pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
            />
            <div
              aria-hidden="true"
              className="from-gold-300 via-gold-400 to-gold-600 absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r"
            />
            <p className="text-gold-300 relative text-xs font-semibold tracking-[0.14em] uppercase">
              Forum Update
            </p>
            <h1 className="relative mt-3 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <time
              dateTime={date}
              className="relative mt-4 inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 ring-1 ring-white/20"
            >
              Posted {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
            </time>
            {tags && tags.length > 0 && (
              <div className="relative mt-5 flex flex-wrap justify-center">
                {tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tags/${slugify(tag)}`}
                    className="bg-gold-400/15 text-gold-200 ring-gold-400/40 hover:bg-gold-400/25 mr-2 mb-2 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 transition hover:text-white"
                  >
                    {tag.split(' ').join('-')}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {eventDate && (
            <section
              aria-label="Event details"
              className="border-gold-200 border-t-gold-400 from-gold-50 dark:border-t-gold-500 mt-6 rounded-2xl border border-t-4 bg-gradient-to-b to-white p-5 shadow-sm sm:p-6 dark:border-gray-700 dark:from-gray-900 dark:to-gray-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-navy-900 text-lg font-semibold dark:text-white">
                  Event details
                </h2>
                <EventDate start={eventDate} end={eventEndDate} />
              </div>
              <dl className="mt-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-gold-700 dark:text-gold-300 text-xs font-semibold tracking-wide uppercase">
                    When
                  </dt>
                  <dd className="mt-1 text-slate-900 dark:text-gray-100">
                    {formatEventDate(eventDate, eventEndDate)}
                    {eventTime && <span className="block">{eventTime}</span>}
                  </dd>
                </div>
                {eventMode && (
                  <div>
                    <dt className="text-gold-700 dark:text-gold-300 text-xs font-semibold tracking-wide uppercase">
                      Where
                    </dt>
                    <dd className="mt-1 text-slate-900 dark:text-gray-100">{eventMode}</dd>
                    {eventLink && (
                      <dd className="mt-2">
                        <a
                          href={eventLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-navy-900 hover:bg-navy-800 inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm transition"
                        >
                          Join meeting
                        </a>
                      </dd>
                    )}
                  </div>
                )}
                {eventSpeakers && eventSpeakers.length > 0 && (
                  <div>
                    <dt className="text-gold-700 dark:text-gold-300 text-xs font-semibold tracking-wide uppercase">
                      {eventSpeakers.length > 1 ? 'Resource persons' : 'Resource person'}
                    </dt>
                    {eventSpeakers.map((speaker) => (
                      <dd key={speaker} className="mt-1 text-slate-900 dark:text-gray-100">
                        {speaker}
                      </dd>
                    ))}
                  </div>
                )}
              </dl>
              <div className="mt-5 border-t border-slate-200 pt-5 dark:border-gray-700">
                {registerLink && <RegisterCta href={registerLink} registerBy={registerBy} />}
                <EventActions {...actions} />
              </div>
            </section>
          )}

          {!eventDate && (
            <div className="mt-6">
              <EventActions {...actions} />
            </div>
          )}

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-gray-700 dark:bg-gray-900">
            {/* Posters are capped in height so the text after them isn't a full screen away */}
            {/* Brand accents: gold bar on section headings, navy bold text, gold rules and list markers */}
            <div className="prose dark:prose-invert prose-h2:border-l-4 prose-h2:border-gold-400 prose-h2:pl-3 prose-h2:text-navy-900 dark:prose-h2:text-white prose-strong:text-navy-900 dark:prose-strong:text-gold-200 prose-hr:border-gold-200 dark:prose-hr:border-gray-700 prose-li:marker:text-gold-500 post-body max-w-none text-black dark:text-white [&_img]:mx-auto [&_img]:max-h-[70vh] [&_img]:w-auto [&_img]:rounded-xl [&_img]:shadow-md">
              {children}
            </div>
          </div>

          {siteMetadata.comments && (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
              <Comments slug={slug} />
            </div>
          )}

          <footer className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {prev && prev.path ? (
              <div className="hover:border-gold-300 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-gray-400">
                  Previous Update
                </p>
                <Link
                  href={`/${prev.path}`}
                  className="text-navy-800 hover:text-gold-700 dark:text-gold-300 dark:hover:text-gold-200 mt-2 block text-sm font-semibold"
                  aria-label={`Previous update: ${prev.title}`}
                >
                  &larr; {prev.title}
                </Link>
              </div>
            ) : (
              <div />
            )}

            {next && next.path && (
              <div className="hover:border-gold-300 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:shadow-md sm:text-right dark:border-gray-700 dark:bg-gray-900">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-gray-400">
                  Next Update
                </p>
                <Link
                  href={`/${next.path}`}
                  className="text-navy-800 hover:text-gold-700 dark:text-gold-300 dark:hover:text-gold-200 mt-2 block text-sm font-semibold"
                  aria-label={`Next update: ${next.title}`}
                >
                  {next.title} &rarr;
                </Link>
              </div>
            )}
          </footer>

          <div className="mt-6">
            <Link
              href={`/${basePath}`}
              className="text-navy-800 hover:text-gold-700 dark:text-gold-300 dark:hover:text-gold-200 text-sm font-semibold"
              aria-label="Back to updates"
            >
              &larr; Back to Updates
            </Link>
          </div>
        </div>
      </article>
    </SectionContainer>
  )
}
