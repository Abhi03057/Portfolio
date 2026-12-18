import BootScreen from '@/components/BootScreen'
import Background from '@/components/Background'
import Navbar from '@/components/Navbar'
import Toaster from '@/components/Toaster'
import Hero from '@/components/Hero'
import Terminal from '@/components/Terminal'
import OsWindow from '@/components/OsWindow'
import Dock from '@/components/Dock'
import WindowLayer from '@/components/WindowLayer'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Skills from '@/components/Skills'
import Certificates from '@/components/Certificates'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <BootScreen />
      <Background />
      <Navbar />
      <Toaster />
      <main>
        <Hero />
        <Terminal />
        <OsWindow app="about"><About /></OsWindow>
        <OsWindow app="career"><Experience /></OsWindow>
        <OsWindow app="projects"><Projects /></OsWindow>
        <OsWindow app="skills"><Skills /></OsWindow>
        <OsWindow app="trophies"><Certificates /></OsWindow>
        <OsWindow app="mail"><Contact /></OsWindow>
      </main>
      <Footer />
      <Dock />
      <WindowLayer />
    </>
  )
}
