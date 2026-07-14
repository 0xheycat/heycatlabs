import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '0xheycat',
  description: 'Developer profile and project hub.'
}

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
