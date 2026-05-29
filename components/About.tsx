'use client'

import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Layers, BrainCircuit, TrendingUp } from 'lucide-react'

function CountUp({ to, label }: { to: number; label: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1200
    const step = 16
    const increment = to / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= to) { setCount(to); clearInterval(timer) }
      else setCount(Math.round(start))
    }, step)
    return () => clearInterval(timer)
  }, [inView, to])

  return (
    <div ref={ref} className="text-center">
      <span className="font-display font-extrabold text-4xl text-accent block">
        {count}<span>+</span>
      </span>
      <span className="font-body text-text-secondary text-xs mt-1 block">{label}</span>
    </div>
  )
}

const pillars = [
  {
    icon: Layers,
    title: 'End-to-End Delivery',
    text: 'From backlog to release — I own roadmaps, sprints, and stakeholder comms across cross-functional teams.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Workflow Integration',
    text: 'I build AI-assisted workflows using Claude and ChatGPT — for content ops, brief drafting, QA, and entity extraction at scale.',
  },
  {
    icon: TrendingUp,
    title: 'Growth via SEO',
    text: '0 → 102K impressions in 3 months. I combine Ahrefs, SurferSEO, and structured content ops to drive measurable organic growth.',
  },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-24 bg-surface-1">
      <div className="section" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-xs font-body font-medium tracking-widest uppercase mb-3">About</p>
          <h2 className="section-title">Who I am</h2>
          <div className="section-line" />
        </motion.div>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-14 max-w-2xl"
        >
          <p className="font-body text-text-secondary leading-relaxed text-base md:text-lg">
            MSc Business Informatics student at <span className="text-text-primary font-medium">TU Wien</span> with 4+ years of experience in digital project delivery. My work sits at the intersection of{' '}
            <span className="text-accent font-medium">IT project management</span>,{' '}
            <span className="text-accent font-medium">AI-driven automation</span>, and{' '}
            <span className="text-accent font-medium">growth strategy</span> — I&apos;ve taken products from
            whiteboard to production, built teams, and shipped measurable results using modern tooling and structured processes.
          </p>
        </motion.div>

        {/* 3 pillar cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {pillars.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
              className="p-6 rounded-2xl bg-surface-2 border border-border hover:border-accent/40 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <Icon size={20} className="text-accent" />
              </div>
              <h3 className="font-display font-bold text-text-primary text-base mb-2">{title}</h3>
              <p className="font-body text-text-secondary text-sm leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="grid grid-cols-3 gap-6 p-6 rounded-2xl bg-surface-2 border border-border"
        >
          <CountUp to={4} label="Years in PM & SEO" />
          <CountUp to={100} label="SEO pages coordinated" />
          <CountUp to={102} label="K impressions in 3 mo." />
        </motion.div>
      </div>
    </section>
  )
}
