import localFont from 'next/font/local'

/** Reddit Sans variable (latin), self-host. Lisensi di LICENSE-OFL.txt. */
export const redditSans = localFont({
  src: './RedditSans-Variable.woff2',
  weight: '400 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-reddit',
  fallback: ['system-ui', 'sans-serif'],
})
