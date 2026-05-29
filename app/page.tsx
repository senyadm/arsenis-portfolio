'use client'

import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="bg-surface min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <footer className="border-t border-border py-8 text-center text-text-secondary text-sm font-body">
        <p>© {new Date().getFullYear()} Arsenis Mezentsev. Built with Next.js & TypeScript.</p>
      </footer>
    </main>
  )
}
