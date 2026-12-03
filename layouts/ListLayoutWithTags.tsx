'use client'

import { useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { formatDate } from 'pliny/utils/formatDate'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Updates } from 'contentlayer/generated'
import Link from '@/components/Link'
import Tag from '@/components/Tag'
import EventDate from '@/components/EventDate'
import PageHero from '@/components/PageHero'
import siteMetadata from '@/data/siteMetadata'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Updates>[]
  title: string
  initialDisplayPosts?: CoreContent<Updates>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '') // Remove leading slash
    .replace(/\/page\/\d+\/?$/, '') // Remove any trailing /page
    .replace(/\/$/, '') // Remove trailing slash
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <div className="pt-8">
      <nav className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm dark:border-gray-700 dark:bg-gray-900">
        {!prevPage && (
          <button className="cursor-auto rounded-md px-3 py-1.5 text-gray-400" disabled={!prevPage}>
            Previous
          </button>
        )}
        {prevPage && (
          <Link
            href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
            rel="prev"
            className="text-navy-800 hover:bg-gold-50 rounded-md px-3 py-1.5 font-medium"
          >
            Previous
          </Link>
        )}
        <span className="font-medium text-gray-700 dark:text-gray-200">
          {currentPage} of {totalPages}
        </span>
        {!nextPage && (
          <button className="cursor-auto rounded-md px-3 py-1.5 text-gray-400" disabled={!nextPage}>
            Next
          </button>
        )}
        {nextPage && (
          <Link
            href={`/${basePath}/page/${currentPage + 1}`}
            rel="next"
            className="text-navy-800 hover:bg-gold-50 rounded-md px-3 py-1.5 font-medium"
          >
            Next
          </Link>
        )}
      </nav>
    </div>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const [searchValue, setSearchValue] = useState('')
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])

  const basePosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts
  const displayPosts = useMemo(() => {
    if (!searchValue.trim()) return basePosts
    const query = searchValue.toLowerCase()
    return basePosts.filter((post) => {
      const tagText = post.tags?.join(' ') || ''
      const searchable = `${post.title} ${post.summary} ${tagText}`
      return searchable.toLowerCase().includes(query)
    })
  }, [basePosts, searchValue])

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHero
        eyebrow="Updates Hub"
        title={title}
        description="Explore announcements, activities, and academic milestones from the SMS Research Forum."
        hideDescriptionOnMobile
      >
        <div className="relative mt-4 max-w-xl sm:mt-6">
          <label>
            <span className="sr-only">Search updates</span>
            <input
              aria-label="Search updates"
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Search by title, summary, or tag"
              className="focus:border-gold-400 focus:ring-gold-300/40 block w-full rounded-xl border border-white/20 bg-white px-4 py-3 pr-11 text-sm text-slate-900 outline-none focus:ring-2 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </label>
          <svg
            className="absolute top-3.5 right-3 h-5 w-5 text-slate-400 dark:text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </PageHero>

      <div className="mt-4 flex flex-col gap-4 lg:mt-8 lg:flex-row lg:items-start lg:gap-6">
        <aside className="lg:sticky lg:top-20 lg:w-[280px] lg:flex-shrink-0">
          <div className="-mx-4 lg:mx-0 lg:rounded-2xl lg:border lg:border-slate-200 lg:bg-white lg:p-5 lg:shadow-sm dark:lg:border-gray-700 dark:lg:bg-gray-900">
            <h2 className="hidden text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase lg:block dark:text-gray-400">
              Categories
            </h2>
            <div className="flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mt-4 lg:block lg:overflow-visible lg:px-0 lg:pb-0">
              {pathname.startsWith('/updates') ? (
                <h3 className="bg-navy-900 border-navy-900 dark:bg-gold-400/20 dark:text-gold-200 inline-flex min-h-11 shrink-0 items-center rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold whitespace-nowrap text-white uppercase lg:min-h-0 lg:rounded-lg lg:border-0">
                  All Updates
                </h3>
              ) : (
                <Link
                  href={`/updates`}
                  className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold whitespace-nowrap text-gray-700 uppercase hover:bg-slate-100 hover:text-sky-700 lg:flex lg:min-h-0 lg:rounded-lg lg:border-0 lg:bg-transparent dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-sky-300"
                >
                  All Updates
                </Link>
              )}
              <ul className="flex gap-2 lg:mt-2 lg:block lg:space-y-1">
                {sortedTags.map((t) => {
                  const active = decodeURI(pathname.split('/tags/')[1] || '') === slug(t)
                  return (
                    <li key={t} className="shrink-0">
                      {active ? (
                        <h3 className="bg-navy-900 border-navy-900 dark:bg-gold-400/20 dark:text-gold-200 inline-flex min-h-11 shrink-0 items-center rounded-full border border-slate-200 px-3 py-2 text-sm font-semibold whitespace-nowrap text-white uppercase lg:min-h-0 lg:rounded-lg lg:border-0">
                          {`${t} (${tagCounts[t]})`}
                        </h3>
                      ) : (
                        <Link
                          href={`/tags/${slug(t)}`}
                          className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium whitespace-nowrap text-gray-600 uppercase hover:bg-slate-100 hover:text-sky-700 lg:min-h-0 lg:rounded-lg lg:border-0 lg:bg-transparent dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-sky-300"
                          aria-label={`View posts tagged ${t}`}
                        >
                          {`${t} (${tagCounts[t]})`}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          {!displayPosts.length && (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-sm text-slate-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
              No updates found.
            </div>
          )}

          <ul className="space-y-4">
            {displayPosts.map((post) => {
              const { path, date, title, summary, tags, eventDate, eventEndDate } = post
              return (
                <li key={path}>
                  <article className="border-l-gold-400 hover:border-gold-300 relative rounded-2xl border border-l-4 border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-gray-700 dark:bg-gray-900">
                    <div className="flex flex-wrap items-center gap-3">
                      <time
                        dateTime={date}
                        suppressHydrationWarning
                        className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-gray-800 dark:text-gray-300"
                      >
                        Posted {formatDate(date, siteMetadata.locale)}
                      </time>
                      <EventDate start={eventDate} end={eventEndDate} />
                      <div className="flex flex-wrap">
                        {tags?.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    </div>

                    <h2 className="mt-4 text-xl leading-snug font-semibold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                      <Link
                        href={`/${path}`}
                        className="text-slate-900 after:absolute after:inset-0 after:rounded-2xl dark:text-white"
                      >
                        {title}
                      </Link>
                    </h2>

                    {/* Summaries are cut to 3 lines on phones so the list is easier to scan */}
                    <div className="prose mt-3 line-clamp-3 max-w-none text-slate-600 sm:line-clamp-none dark:text-gray-300">
                      {summary}
                    </div>

                    <div className="mt-4">
                      <Link
                        href={`/${path}`}
                        className="text-navy-800 hover:text-gold-700 dark:text-gold-300 dark:hover:text-gold-200 text-sm font-semibold"
                        aria-label={`Read update: ${title}`}
                      >
                        Read update &rarr;
                      </Link>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>

          {pagination && pagination.totalPages > 1 && !searchValue && (
            <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
          )}
        </main>
      </div>
    </div>
  )
}
