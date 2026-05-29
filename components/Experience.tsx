'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin } from 'lucide-react'

const experiences = [
  {
    title: 'SEO Project Manager',
    subtitle: 'Content Operations Lead',
    company: 'G-inc — Affiliate & iGaming',
    period: 'Mar 2025 – Apr 2026',
    location: 'Athens, Greece',
    accent: '#3B82F6',
    tags: ['SEO', 'AI Workflows', 'Trello', 'SurferSEO', 'Ahrefs'],
    bullets: [
      'Managed distributed team of 3–5 delivering SEO content across Greek and Swiss affiliate projects',
      'Coordinated 100+ SEO pages from brief creation through editorial QA and optimization',
      'Grew one affiliate site from 0 → 102,000 impressions in 3 months',
      'Standardized briefs, QA checklists, and revision workflows in Trello',
      'Built AI-assisted pipelines for keyword clustering, brief drafting, and entity extraction',
    ],
  },
  {
    title: 'Digital Project Manager',
    subtitle: 'Solo PM · Full Product Lifecycle',
    company: 'BOOSTER AUTO s.r.o',
    period: 'Aug 2023 – Aug 2025',
    location: 'Prague / Remote',
    accent: '#06B6D4',
    tags: ['Agile', 'Roadmap', 'Next.js', 'Figma', 'Technical SEO'],
    bullets: [
      'Sole PM leading cross-functional team of 5 from concept through MVP to production',
      'Owned roadmap, backlog, sprint planning, and releases via Agile/Kanban in Trello',
      'Partnered with engineers on Next.js performance, technical SEO, routing, and analytics',
      'Directed UI/UX in Figma; ran design QA across desktop, tablet, and mobile',
      'Delivered KPI dashboards and stakeholder reports throughout the project lifecycle',
    ],
  },
  {
    title: 'Web Developer',
    subtitle: 'Frontend · Web3 MVP',
    company: 'Blockchain University',
    period: 'Jan 2023 – Mar 2023',
    location: 'Astana, Kazakhstan',
    accent: '#8B5CF6',
    tags: ['Next.js', 'React', 'MetaMask', 'Vercel', 'MERN'],
    bullets: [
      'Built responsive React/Next.js interfaces for a Web3 MVP in a MERN stack environment',
      'Integrated MetaMask wallet and blockchain-based authentication flow',
      'Deployed to Vercel; coordinated delivery with Agile workflow in Trello',
    ],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" className="py-24 bg-surface-1">
      <div className="section" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-xs font-body font-medium tracking-widest uppercase mb-3">Career</p>
          <h2 className="section-title">Experience</h2>
          <div className="section-line" />
        </motion.div>

        <div className="flex flex-col gap-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.15 }}
              className="group rounded-2xl border border-border bg-surface-2 overflow-hidden transition-all duration-300 hover:border-opacity-60"
              style={{ '--accent': exp.accent } as React.CSSProperties}
            >
              {/* Top accent bar */}
              <div className="h-0.5 w-full" style={{ background: `linear-gradient(90deg, ${exp.accent}, transparent)` }} />

              <div className="p-6 md:p-8">
                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                  <div>
                    <h3 className="font-display font-bold text-text-primary text-xl leading-tight">
                      {exp.title}
                    </h3>
                    <p className="font-body text-sm mt-0.5" style={{ color: exp.accent }}>
                      {exp.subtitle}
                    </p>
                    <p className="font-body text-text-secondary text-sm mt-1 font-medium">{exp.company}</p>
                  </div>

                  {/* Date + location chips */}
                  <div className="flex flex-col gap-2 md:items-end flex-shrink-0">
                    <span
                      className="inline-flex items-center text-xs font-body font-semibold px-3 py-1 rounded-full"
                      style={{ color: exp.accent, background: `${exp.accent}15`, border: `1px solid ${exp.accent}30` }}
                    >
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 text-text-secondary text-xs font-body">
                      <MapPin size={11} className="opacity-60" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-body px-2.5 py-1 rounded-md text-text-secondary"
                      style={{ background: '#222', border: '1px solid #2A2A2A' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bullets */}
                <ul className="flex flex-col gap-2.5">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-text-secondary text-sm font-body leading-relaxed">
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0 mt-2"
                        style={{ background: exp.accent }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
