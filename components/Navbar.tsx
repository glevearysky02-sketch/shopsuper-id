// Navbar: logo kiri, nav kanan, sticky dengan blur glass
export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{
        // Liquid glass effect
        background: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(255,255,255,0.3)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.05)',
      }}
    >
      <span className="text-xl font-bold tracking-tight text-blue-600">
        Shop Super.id
      </span>
      <div className="flex gap-6 text-sm font-medium text-gray-700">
        <a href="#shop" className="hover:text-blue-600 transition-colors">Shop</a>
        <a href="#about" className="hover:text-blue-600 transition-colors">Owner</a>
      </div>
    </nav>
  )
}
