// Panel owner: form tambah produk langsung ke Supabase
// Nanti bisa ditambah auth kalau perlu
'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function AdminPage() {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    image_url: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')

    const { error } = await supabase.from('products').insert({
      name: form.name,
      description: form.description,
      price: Number(form.price),
      image_url: form.image_url,
    })

    if (error) {
      setStatus('error')
      setMessage('Gagal: ' + error.message)
    } else {
      setStatus('success')
      setMessage('Produk berhasil ditambahkan!')
      setForm({ name: '', description: '', price: '', image_url: '' })
    }
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-blue-100 bg-white/60 backdrop-blur focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800 placeholder-gray-300"

  return (
    <main className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #e0f0ff, #ffffff)' }}
    >
      <div
        className="w-full max-w-md p-8 rounded-3xl"
        style={{
          background: 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.5)',
          boxShadow: '0 8px 40px rgba(37,99,235,0.1)',
        }}
      >
        <h1 className="text-2xl font-extrabold text-blue-700 mb-6">
          🛠️ Panel Owner
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            className={inputClass}
            placeholder="Nama produk"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <textarea
            className={inputClass}
            placeholder="Deskripsi produk"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
          />
          <input
            className={inputClass}
            placeholder="Harga (angka saja)"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
          <input
            className={inputClass}
            placeholder="URL gambar (opsional)"
            value={form.image_url}
            onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          />

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full py-3 rounded-xl font-bold text-white transition-opacity disabled:opacity-60"
            style={{ background: 'linear-gradient(90deg, #2563eb, #60a5fa)' }}
          >
            {status === 'loading' ? 'Menyimpan...' : 'Tambah Produk'}
          </button>
        </form>

        {message && (
          <p className={`mt-4 text-sm text-center font-medium ${
            status === 'success' ? 'text-green-500' : 'text-red-500'
          }`}>
            {message}
          </p>
        )}
      </div>
    </main>
  )
}
