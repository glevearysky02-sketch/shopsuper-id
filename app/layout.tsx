// Root layout: Lenis smooth scroll di-init di sini
'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    // Lenis: smooth scroll native-feel
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <html lang="id">
      <body className="bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  )
}
