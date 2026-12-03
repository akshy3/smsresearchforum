import { genPageMetadata } from 'app/seo'
import GalleryGrid from '@/components/GalleryGrid'
import PageHero from '@/components/PageHero'
import { galleryPhotos } from '@/data/galleryData'

export const metadata = genPageMetadata({
  title: 'Gallery',
  description:
    'Photo archive of SMS Research Forum events, including Conference and Doctoral Colloquium 2026.',
  image: galleryPhotos[0]?.src,
})

export default function GalleryPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <PageHero
        title="Gallery"
        description="A visual archive of research forum programmes, academic sessions, participant moments, and event highlights from SMS, CUSAT. Tap a photo to view it full screen."
      />

      <section className="mt-8 rounded-[1.75rem] border border-slate-300/70 bg-[linear-gradient(135deg,#edf2f8_0%,#e3ebf4_100%)] p-4 shadow-sm sm:p-6 dark:border-gray-700 dark:bg-gray-900">
        <GalleryGrid photos={galleryPhotos} />
      </section>
    </div>
  )
}
