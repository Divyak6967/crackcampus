import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import Statistics from './components/sections/Statistics'
import Courses from './components/sections/Courses'
import Testimonials from './components/sections/Testimonials'
import Companies from './components/sections/Companies'
import FAQ from './components/sections/FAQ'
import CTA from './components/sections/CTA'
import Contact from './components/sections/Contact'
import ScrollProgressBar from './components/widgets/ScrollProgressBar'
import BackToTop from './components/widgets/BackToTop'
import MouseGlow from './components/widgets/MouseGlow'
import CustomCursor from './components/widgets/CustomCursor'
import FloatingActionButton from './components/widgets/FloatingActionButton'
import PageLoader from './components/widgets/PageLoader'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="relative min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <PageLoader />
      <ScrollProgressBar />
      <MouseGlow />
      <CustomCursor />

      {/* Skip link for keyboard users */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <Features />
        <Statistics />
        <Courses />
        <Testimonials />
        <Companies />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />

      <BackToTop />
      <FloatingActionButton />
    </div>
  )
}
