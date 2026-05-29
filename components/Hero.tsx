'use client'

import { motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import { ArrowDown } from 'lucide-react'

const HeroBackground = dynamic(() => import('./HeroBackground'), { ssr: false })

const words = ['ship products.', 'lead teams.', 'build with AI.']

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-surface"
    >
      <HeroBackground />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#0D0D0D_80%)] pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-accent text-xs font-body font-medium tracking-[0.25em] uppercase mb-6"
        >
          Vienna · PM & AI Integration
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-text-primary leading-none tracking-tight mb-5"
        >
          Arsenis
          <br />
          <span className="text-accent">Mezentsev</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-body text-text-secondary text-base md:text-xl font-light tracking-wide mb-3"
        >
          I manage digital products end-to-end —
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-body text-text-primary text-base md:text-xl font-medium tracking-wide mb-10"
        >
          from zero to launch, across engineering, SEO, and AI-driven workflows.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          {['IT Project Manager', 'SEO Strategist', 'AI Workflow Builder'].map((tag) => (
            <span
              key={tag}
              className="text-xs font-body font-medium text-accent/80 border border-accent/20 bg-accent/5 px-4 py-1.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        <motion.a
          href="#experience"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 px-7 py-3 border border-accent text-accent font-body text-sm font-medium rounded-full hover:bg-accent hover:text-white transition-all duration-300"
        >
          See my work
          <ArrowDown size={15} />
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-accent/60 to-transparent mx-auto"
        />
      </motion.div>
    </section>
  )
}
