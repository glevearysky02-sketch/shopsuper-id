// Homepage: susun semua section
import Navbar from '@/components/Navbar'
import Banner from '@/components/Banner'
import ShopSection from '@/components/ShopSection'
import SosmedBar from '@/components/SosmedBar'

export default function Home() {
  return (
    <main
      style={{
        // Background putih dengan hint biru sangat tipis
        background: 'linear-gradient(180deg, #f0f7ff 0%, #ffffff 30%)',
        minHeight: '100vh',
      }}
    >
      <Navbar />
      <Banner />
      <ShopSection />
      <SosmedBar />

      <footer className="text-center py-8 text-gray-300 text-sm">
        © 2025 Shop Super.id
      </footer>
    </main>
  )
}
