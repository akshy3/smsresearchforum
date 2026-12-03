import Link from '@/components/Link'
import PageHero from '@/components/PageHero'
import { genPageMetadata } from 'app/seo'
import { conference2026 } from '@/data/conferenceData'
import { committeeGuidelines } from '@/data/committeesData'

export const metadata = genPageMetadata({
  title: 'Downloads',
  description: 'Resources, archives, and supporting material from SMS Research Forum.',
})

const resources = [
  {
    title: 'Synopsis Library',
    description:
      'Access doctoral synopsis submissions and browse research work by stream, year, or advisor.',
    href: '/synopsis',
    cta: 'Open Synopsis Library',
  },
  {
    title: 'Newsletters',
    description:
      'Read and download newsletter issues from SMS Research Forum, including research updates and scholar community highlights.',
    href: '/newsletters',
    cta: 'Open Newsletters',
  },
  {
    title: "Conference '26",
    description:
      'Find the official conference overview, call for papers, doctoral colloquium details, and participation information.',
    href: '/conference-2026',
    cta: 'Open Conference Section',
  },
  {
    title: conference2026.proceedings.title,
    description: conference2026.proceedings.description,
    href: conference2026.proceedings.href,
    cta: conference2026.proceedings.cta,
  },
  {
    title: committeeGuidelines.title,
    description: committeeGuidelines.description,
    href: committeeGuidelines.href,
    cta: 'Download Guidelines',
  },
]

export default function DownloadsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHero
        title="Downloads and Resources"
        description="A quieter space for reusable materials, research archives, and supporting forum resources."
      />

      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {resources.map((resource) => (
          <article
            key={resource.title}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-900"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {resource.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-gray-300">
              {resource.description}
            </p>
            <div className="mt-5">
              <Link
                href={resource.href}
                className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                {resource.cta}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
