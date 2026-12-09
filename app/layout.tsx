// app/layout.tsx
import { Amiri } from 'next/font/google'
import './globals.css'

const amiri = Amiri({ 
  weight: ['400', '700'], 
  subsets: ['arabic'],
  variable: '--font-amiri'
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${amiri.variable} font-sans bg-stone-50 text-stone-800 dark:bg-stone-900 dark:text-stone-100`}>
        {children}
      </body>
    </html>
  )
}
