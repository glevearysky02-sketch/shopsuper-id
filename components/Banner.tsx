// Banner: CSS gradient + text — TIDAK pakai gambar berat
// Judul muncul per kata saat scroll pakai GSAP ScrollTrigger
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Banner() {
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!titleRef.current) return

    // Ambil semua word span, animasi masuk per kata saat scroll
    const words = titleRef.current.querySelectorAll('.word')
    gsap.fromTo(
      words,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12, // jeda antar kata
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        },
      }
    )
  }, [])

  // Split judul jadi per kata untuk animasi
  const title = 'Belanja Apa Aja, Ada di Sini'
  const words = title.split(' ')

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20"
      style={{
        // Liquid glass banner — gradient biru putih, ringan, nol gambar
        background: 'linear-gradient(135deg, #e0f0ff 0%, #ffffff 50%, #cce4ff 100%)',
      }}
    >
      {/* Dekorasi blur circle — efek glass tanpa gambar */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-30 blur-3xl pointer-events-none"
        style={{ background: '#3b82f6' }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: '#93c5fd' }} />

      <div ref={titleRef} className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-700 leading-tight mb-4">
          {words.map((word, i) => (
            // Tiap kata dibungkus span untuk GSAP animasi
            <span key={i} className="word inline-block mr-3">{word}</span>
          ))}
        </h1>
        <p className="text-gray-500 text-lg md:text-xl mb-8">
          Produk pilihan, harga terbaik — Shop Super.id
        </p>
        <a
          href="#shop"
          className="inline-block px-8 py-3 rounded-full font-semibold text-white transition-transform hover:scale-105"
          style={{
            background: 'linear-gradient(90deg, #2563eb, #60a5fa)',
            boxShadow: '0 4px 20px rgba(37,99,235,0.3)',
          }}
        >
          Lihat Produk
        </a>
      </div>
    </section>
  )
}
