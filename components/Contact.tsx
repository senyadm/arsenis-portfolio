'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Linkedin, Github, ArrowUpRight } from 'lucide-react'

const links = [
  {
    icon: Mail,
    label: 'Email',
    value: 'arsenismezentsev@gmail.com',
    href: 'mailto:arsenismezentsev@gmail.com',
    accent: '#3B82F6',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/arsenism',
    href: 'https://linkedin.com/in/arsenism',
    accent: '#0A66C2',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/senyadm',
    href: 'https://github.com/senyadm',
    accent: '#E2E8F0',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="py-24 bg-surface-1">
      <div className="section" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-accent text-xs font-body font-medium tracking-widest uppercase mb-3">Get in touch</p>
          <h2 className="section-title">Let&apos;s talk.</h2>
          <div className="section-line" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="font-body text-text-primary text-2xl font-display font-bold leading-snug mb-4">
              Open to the right opportunity in Vienna.
            </p>
            <p className="font-body text-text-secondary text-base leading-relaxed mb-6">
              I’m looking for Digital PM, SEO PM, or Technical Coordinator roles where I can own delivery, coordinate teams, improve workflows, and help integrate AI into content, SEO, and product operations.
            </p>
            <p className="font-body text-text-secondary text-sm">
              Feel free to contact me. 
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-col gap-3"
          >
            {links.map(({ icon: Icon, label, value, href, accent }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                whileHover={{ x: 4 }}
                className="flex items-center gap-4 p-5 rounded-xl bg-surface-2 border border-border hover:border-opacity-60 transition-all duration-300 group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                  style={{ background: `${accent}12` }}
                >
                  <Icon size={18} style={{ color: accent }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-text-secondary text-xs">{label}</p>
                  <p className="font-body text-text-primary text-sm font-medium truncate">{value}</p>
                </div>
                <ArrowUpRight
                  size={14}
                  className="text-text-secondary group-hover:text-text-primary transition-colors flex-shrink-0"
                />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
