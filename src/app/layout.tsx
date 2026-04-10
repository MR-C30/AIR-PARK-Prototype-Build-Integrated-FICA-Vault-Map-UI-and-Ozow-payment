import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Air Park | Secure Parking Terminal',
  description: 'High-security vehicle logistics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#06020A]`}>
        {/* We keep this empty so the Dashboard has full control */}
        {children}
      </body>
    </html>
  )
}