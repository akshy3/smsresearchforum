import { genPageMetadata } from 'app/seo'
import UpcomingSeminars from '@/components/UpcomingSeminars'
import PageHero from '@/components/PageHero'

export const metadata = genPageMetadata({
  title: 'Upcoming PhD Seminars',
  description:
    'Upcoming pre-synopsis seminars and open defences of PhD scholars at the School of Management Studies, CUSAT.',
})

export default function SeminarsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHero
        className="mb-8"
        title="Upcoming PhD seminars"
        description="Pre-synopsis seminars and open defences of doctoral scholars at the School of Management Studies, CUSAT. All are welcome to attend."
      />

      <UpcomingSeminars />
    </div>
  )
}
