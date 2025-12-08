import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import GameCategories from '@/components/game-categories'
import GameList from '@/components/game-list'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <HeroSection />
        <GameCategories />
        <GameList />
      </main>
      <Footer />
    </div>
  )
}