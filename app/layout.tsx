import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Anubhav Dwivedi - Full Stack Developer',
  description: 'Personal portfolio of Anubhav Dwivedi, a full stack developer specializing in modern web technologies.',
  keywords: ['Anubhav Dwivedi', 'Full Stack Developer', 'Web Developer', 'Portfolio', 'Next.js', 'React', 'TypeScript'],
  authors: [{ name: 'Anubhav Dwivedi' }],
  creator: 'Anubhav Dwivedi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://anubhav.cloud',
    title: 'Anubhav Dwivedi - Full Stack Developer',
    description: 'Personal portfolio of Anubhav Dwivedi, a full stack developer specializing in modern web technologies.',
    siteName: 'Anubhav Dwivedi Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anubhav Dwivedi - Full Stack Developer',
    description: 'Personal portfolio of Anubhav Dwivedi, a full stack developer specializing in modern web technologies.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
