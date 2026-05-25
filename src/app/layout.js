import { Unbounded, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const unbounded = Unbounded({
  subsets: ['latin'], variable: '--font-unbounded',
  weight: ['400','500','600','700','800','900'], display: 'swap',
})
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'], variable: '--font-jakarta',
  weight: ['400','500','600','700','800'], display: 'swap',
})

export const metadata = {
  title: { default: 'Novasun Solar — Lucknow\'s #1 Solar Installer', template: '%s | Novasun Solar' },
  description: 'Premium rooftop solar installation in Lucknow. Get up to 60% government subsidy under PM Surya Ghar Yojana. 500+ installations. Free site survey.',
  keywords: ['solar installation Lucknow','Novasun Solar','PM Surya Ghar Yojana','rooftop solar UP'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  )
}