import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { heroRoles, marqueeTech, profile, stats } from '../../data/portfolio'
import { useSmoothScroll } from '../../hooks/usePortfolio'
import { FiArrowDown, FiArrowUpRight, FiDownload, FiMapPin } from '../Icons'
import Magnetic from '../ui/Magnetic'
import Marquee from '../ui/Marquee'

export default function Hero() {
  const ref = useRef(null)
  const scrollTo = useSmoothScroll()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setRoleIndex((i) => (i + 1) % heroRoles.length), 2400)
    return () => clearInterval(timer)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 110])
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  return (
    <section id="home" ref={ref} className="relative flex min-h-screen flex-col justify-center pt-28 pb-10">
      <motion.div style={{ y, opacity }} className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                <FiMapPin className="h-3.5 w-3.5 text-brand-400/70" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-[2.6rem] font-semibold leading-[1.03] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.2rem]"
            >
              Hi, I&apos;m{' '}
              <span className="relative inline-block">
                <span className="text-gradient">{profile.firstName}</span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="relative mt-7 h-9 overflow-hidden sm:h-10"
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={roleIndex}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-x-0 top-0 font-mono text-lg font-semibold leading-9 text-white sm:text-2xl sm:leading-10"
                >
                  {heroRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.52 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic strength={0.22}>
                <button type="button" onClick={() => scrollTo('projects')} className="btn-primary group">
                  View my work
                  <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </Magnetic>
              <Magnetic strength={0.22}>
                <a href={profile.resume} download={profile.resumeFileName} className="btn-ghost group">
                  <FiDownload className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Download CV
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-slate-300 transition-colors hover:text-brand-300"
              >
                Let&apos;s talk
                <span className="h-px w-6 bg-slate-500 transition-all duration-300 group-hover:w-9 group-hover:bg-brand-400" />
              </button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-14 grid max-w-lg grid-cols-2 gap-x-6 gap-y-7 border-t border-white/[0.07] pt-8 sm:grid-cols-3"
            >
              {stats.map((item) => (
                <div key={item.label}>
                  <dt className="font-display text-2xl font-bold text-white sm:text-3xl">{item.value}</dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-[0.12em] text-slate-500">{item.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[340px] lg:max-w-none"
          >
            <PortraitCard />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 flex flex-col gap-5 border-t border-white/[0.07] pt-8 sm:mt-20"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-500">Daily toolkit</span>
            <span className="hidden items-center gap-2 font-mono text-[11px] text-slate-600 sm:flex">
              <FiArrowDown className="h-3.5 w-3.5" />
              scroll to explore
            </span>
          </div>
          <Marquee items={marqueeTech} />
        </motion.div>
      </motion.div>
    </section>
  )
}

function PortraitCard() {
  return (
    <div className="relative">
      <div className="relative mx-auto w-full max-w-[380px] rounded-2xl border border-white/10 bg-ink-800 p-2">
        <div className="relative overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-b from-ink-800 to-ink-950">
          <img
            src="/me.webp"
            alt={`${profile.name} — ${profile.role}`}
            className="aspect-[5/6] h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/5 to-transparent" />

          <div className="absolute inset-x-4 bottom-4">
            <p className="font-display text-lg font-bold tracking-tight text-white">{profile.name}</p>
            <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-brand-200/80">
              {profile.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
