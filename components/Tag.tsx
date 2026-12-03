import Link from 'next/link'
import { slug } from 'github-slugger'

interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      // The ::after box widens the tap area to 44px tall without changing the look
      className="bg-navy-50 text-navy-700 hover:bg-gold-100 hover:text-navy-900 dark:bg-gold-400/15 dark:text-gold-200 dark:hover:bg-gold-400/25 relative z-10 mr-2 mb-2 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold transition after:absolute after:inset-x-0 after:-inset-y-2.5 after:content-[''] dark:hover:text-white"
    >
      {text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
