// Card produk dengan Motion: animasi masuk + hover scale
'use client'

import { motion } from 'framer-motion'

type Product = {
  id: string
  name: string
  description: string
  price: number
  image_url: string
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      // Animasi masuk dari bawah
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      // Hover naik sedikit
      whileHover={{ y: -6, scale: 1.02 }}
      className="rounded-2xl overflow-hidden flex flex-col"
      style={{
        // Liquid glass card
        background: 'rgba(255,255,255,0.6)',
        backdropFilter: 'blur(16px) saturate(180%)',
        WebkitBackdropFilter: 'blur(16px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.5)',
        boxShadow: '0 8px 32px rgba(37,99,235,0.08)',
      }}
    >
      {/* Gambar produk */}
      <div className="w-full h-48 bg-blue-50 overflow-hidden">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-blue-200 text-4xl">
            🛍️
          </div>
        )}
      </div>

      {/* Info produk */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-800 text-lg mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2 flex-1">
          {product.description}
        </p>
        <span className="text-blue-600 font-extrabold text-xl">
          Rp {product.price.toLocaleString('id-ID')}
        </span>
      </div>
    </motion.div>
  )
}
