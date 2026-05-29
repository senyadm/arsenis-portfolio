'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Trophy, Zap, ExternalLink } from 'lucide-react'

const education = [
  {
    degree: 'MSc Business Informatics',
    institution: 'TU Wien',
    period: 'Oct 2025 – Present',
    location: 'Vienna, Austria',
    accent: '#3B82F6',
    note: null,
  },
  {
    degree: 'BSc Software Engineering',
    institution: 'Astana IT University',
    period: 'Sep 2021 – Jun 2024',
    location: 'Astana, Kazakhstan',
    accent: '#06B6D4',
    note: 'Thesis: "Aeternum Web — Blockchain-Based E-Learning Platform"\nNext.js · Supabase · Solidity for tokenized certificates',
  },
]

const hackathons = [
  {
    icon: Trophy,
    name: 'BNB Chain Hackathon',
    result: '4th Place / Finalist',
    organizer: 'JAS Ventures · Jun 2022',
    description: 'PM & Frontend on Mind Stream Token (SBT). Built and shipped with a team of 5 in a timed event.',
    accent: '#F59E0B',
  },
  {
    icon: Zap,
    name: 'JAS Ventures Hackathon',
    result: '2nd Place',
    organizer: 'AITU × BNB Chain · Dec 2022',
    description: "PM & Frontend on 'Otrar' — NFT + DAO marketplace — shipped end-to-end in 48 hours.",
    accent: '#10B981',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-24 bg-surface">
      <div className="section" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-xs font-body font-medium tracking-widest uppercase mb-3">Background</p>
          <h2 className="section-title">Education & Projects</h2>
          <div className="section-line" />
        </motion.div>

        {/* Education */}
        <div className="mb-14">
          <p className="font-body text-text-secondary text-xs font-medium tracking-widest uppercase mb-5">Education</p>
          <div className="grid md:grid-cols-2 gap-4">
            {education.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
                className="rounded-2xl border border-border bg-surface-2 overflow-hidden hover:border-opacity-60 transition-all duration-300"
              >
                <div className="h-0.5" style={{ background: `linear-gradient(90deg, ${edu.accent}, transparent)` }} />
                <div className="p-6 flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${edu.accent}15` }}
                  >
                    <GraduationCap size={18} style={{ color: edu.accent }} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-text-primary text-base">{edu.degree}</h4>
                    <p className="font-body text-sm font-medium mt-0.5" style={{ color: edu.accent }}>{edu.institution}</p>
                    <p className="text-text-secondary font-body text-xs mt-1">{edu.period} · {edu.location}</p>
                    {edu.note && (
                      <p className="text-text-secondary font-body text-xs mt-3 leading-relaxed border-t border-border pt-3 whitespace-pre-line">
                        {edu.note}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hackathons */}
        <div>
          <p className="font-body text-text-secondary text-xs font-medium tracking-widest uppercase mb-5">Hackathons</p>
          <div className="grid md:grid-cols-2 gap-4">
            {hackathons.map((h, i) => {
              const Icon = h.icon
              return (
                <motion.div
                  key={h.name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="rounded-2xl border border-border bg-surface-2 overflow-hidden transition-all duration-300 group hover:border-opacity-60"
                >
                  <div className="h-0.5" style={{ background: `linear-gradient(90deg, ${h.accent}, transparent)` }} />
                  <div className="p-6 flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors"
                      style={{ background: `${h.accent}15` }}
                    >
                      <Icon size={18} style={{ color: h.accent }} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-display font-bold text-text-primary text-base">{h.name}</h4>
                        <span
                          className="text-xs font-body font-semibold px-2.5 py-0.5 rounded-full"
                          style={{ color: h.accent, background: `${h.accent}18`, border: `1px solid ${h.accent}30` }}
                        >
                          {h.result}
                        </span>
                      </div>
                      <p className="text-text-secondary font-body text-xs mt-1">{h.organizer}</p>
                      <p className="text-text-secondary font-body text-sm mt-3 leading-relaxed">{h.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
