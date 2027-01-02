import { motion } from 'framer-motion'
import { requestPath, securityPath } from '../../data/portfolio'
import { TechIcon } from '../Icons'
import Reveal, { RevealStagger, staggerItem } from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

export default function Security() {
  return (
    <section id="security" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Toward security"
          title="From building apps to"
          highlight="securing them"
          description="I build mobile apps, including an on-device anti-cheat system. Now I'm adding Linux server administration and networking, working toward IT support and security."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-white">The path so far</h3>
            <ol className="mt-6">
              {securityPath.map((stage, index) => (
                <Reveal as="li" key={stage.title} delay={index * 0.08} className="relative pb-8 pl-8 last:pb-0">
                  {index < securityPath.length - 1 && (
                    <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-3 w-px bg-white/15" />
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-[5px] h-[11px] w-[11px] rounded-full border border-brand-400 ${
                      stage.upcoming ? 'bg-ink-950' : 'bg-brand-400'
                    }`}
                  />
                  <p className="text-xs text-slate-500">{stage.label}</p>
                  <h4 className="mt-1 text-[15px] font-semibold text-white">{stage.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{stage.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-white">
              One app request, followed to the server
            </h3>
            <RevealStagger className="glass-card mt-6 divide-y divide-white/[0.07]" amount={0.1}>
              {requestPath.map((hop) => (
                <motion.div key={hop.title} variants={staggerItem} className="flex gap-4 p-5 sm:gap-5 sm:p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <TechIcon name={hop.icon} className="h-[18px] w-[18px] text-white" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                      <h4 className="text-[15px] font-semibold text-white">{hop.title}</h4>
                      <span className="text-xs text-slate-500">{hop.layer}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{hop.text}</p>
                    <p className="mt-2.5 font-mono text-xs leading-relaxed text-slate-300">{hop.topics.join(' · ')}</p>
                  </div>
                </motion.div>
              ))}
            </RevealStagger>
          </div>
        </div>
      </div>
    </section>
  )
}
