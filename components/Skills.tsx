'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { LayoutGrid, Search, Bot, Code2 } from 'lucide-react'

const skillGroups = [
  {
    icon: LayoutGrid,
    title: 'Project & Product Management',
    subtitle: 'Shipping from idea to production',
    color: '#3B82F6',
    skills: [
      'Agile / Kanban', 'Roadmapping', 'Backlog Management',
      'Sprint Planning', 'Stakeholder Communication', 'KPI Tracking', 'Delivery Ownership',
    ],
  },
  {
    icon: Search,
    title: 'SEO & Content Operations',
    subtitle: 'Organic growth at scale',
    color: '#06B6D4',
    skills: [
      'SurferSEO', 'Ahrefs', 'Google Search Console',
      'Keyword Research', 'SERP Analysis', 'On-page SEO', 'Internal Linking', 'Content QA',
    ],
  },
  {
    icon: Bot,
    title: 'AI-Assisted Workflows',
    subtitle: 'Claude, ChatGPT & automation',
    color: '#8B5CF6',
    skills: [
      'Prompt Engineering', 'Keyword Clustering', 'Brief Drafting',
      'Entity Extraction', 'Editorial QA', 'Process Automation',
    ],
  },
  {
    icon: Code2,
    title: 'Technical Stack',
    subtitle: 'Tools I work with hands-on',
    color: '#10B981',
    skills: [
      'Next.js', 'React', 'TypeScript', 'REST APIs',
      'Git / GitHub', 'Vercel', 'SQL', 'MongoDB', 'Solidity / Web3',
    ],
  },
]

function SkillCard({ group, index, isOpen, onToggle }: {
  group: typeof skillGroups[0]
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  const Icon = group.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative cursor-pointer"
      onClick={onToggle}
    >
      {/* Glow on open */}
      {isOpen && (
        <motion.div
          layoutId={`glow-${group.title}`}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: `0 0 40px ${group.color}22, 0 0 0 1px ${group.color}44` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}

      <div
        className="rounded-2xl border transition-all duration-300 overflow-hidden"
        style={{
          background: isOpen ? `${group.color}08` : '#1A1A1A',
          borderColor: isOpen ? `${group.color}50` : '#2A2A2A',
        }}
      >
        {/* Card front — always visible */}
        <div className="p-6 flex items-center gap-4">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
            style={{ background: isOpen ? `${group.color}25` : `${group.color}12` }}
          >
            <Icon size={22} style={{ color: group.color }} />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-text-primary text-sm leading-snug">{group.title}</h3>
            <p className="font-body text-text-secondary text-xs mt-0.5">{group.subtitle}</p>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.25 }}
            className="text-text-secondary flex-shrink-0 w-5 h-5 flex items-center justify-center"
            style={{ color: isOpen ? group.color : undefined }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </motion.div>
        </div>

        {/* Expanded skills */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="px-6 pb-6 pt-1">
                {/* Divider */}
                <div className="h-px mb-4" style={{ background: `${group.color}25` }} />
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.04, duration: 0.2 }}
                      className="text-xs font-body font-medium px-3 py-1.5 rounded-full"
                      style={{
                        color: group.color,
                        background: `${group.color}12`,
                        border: `1px solid ${group.color}25`,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="skills" className="py-24 bg-surface">
      <div className="section" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-accent text-xs font-body font-medium tracking-widest uppercase mb-3">Expertise</p>
          <h2 className="section-title">Skills</h2>
          <div className="section-line" />
          <p className="font-body text-text-secondary text-sm">Click a card to explore.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {skillGroups.map((group, i) => (
            <SkillCard
              key={group.title}
              group={group}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
