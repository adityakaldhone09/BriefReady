'use client'

import { motion } from 'framer-motion'
import { Link } from '@/components/navigation/link'
import {
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  FileCheck2,
  FileText,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react'
import { Logo } from '@/components/brand/logo'
import { EASE_OUT } from '@/components/motion/primitives'

const NAV = [
  { href: '#features', label: 'Features' },
  { href: '#process', label: 'How it works' },
  { href: '#evidence', label: 'Evidence model' },
  { href: '#workspace', label: 'For teams' },
  { href: '#faq', label: 'FAQ' },
]

const EXAMPLE_REQUIREMENTS = [
  { label: 'Product browsing and catalog', status: 'Confirmed', icon: CheckCircle2, tone: 'text-emerald-700 bg-emerald-50' },
  { label: 'Visual direction: “modern”', status: 'Unclear', icon: MessageSquareText, tone: 'text-amber-700 bg-amber-50' },
  { label: 'Payment provider not specified', status: 'Missing', icon: CircleHelp, tone: 'text-slate-600 bg-slate-100' },
]

export function LandingNav() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="sticky top-0 z-40 border-b border-border bg-white/95"
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Link href="/" aria-label="BriefReady home"><Logo subtitle={false} /></Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary">{item.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="hidden rounded-lg px-3 py-2 text-[13px] font-semibold text-foreground transition-colors hover:bg-muted sm:inline-flex">Open workspace</Link>
          <Link href="/dashboard/new" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-[13px] font-semibold text-white shadow-sm transition-colors hover:bg-primary/90">
            Create a brief <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </motion.header>
  )
}

export function Hero() {
  return (
    <section className="bg-[#f8faf8]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:py-24">
        <div className="flex flex-col items-start">
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: EASE_OUT }} className="inline-flex items-center gap-2 rounded-full border border-[#cfe3d8] bg-[#edf5f0] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">
            <span className="size-1.5 rounded-full bg-brand" />
            AI-assisted project scoping
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.04, ease: EASE_OUT }}
            className="mt-7 max-w-[640px] text-[42px] leading-[1.07] font-semibold tracking-[-0.045em] text-foreground text-balance sm:text-5xl lg:text-[58px]"
          >
            Make the scope clear <span className="text-primary">before the work begins.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.09, ease: EASE_OUT }}
            className="mt-6 max-w-[560px] text-[16px] leading-[1.8] text-muted-foreground sm:text-[17px]"
          >
            Turn a client’s first message into a structured project brief. See what is confirmed, what needs a decision, and what has not been specified — with source quotes attached.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.38, delay: 0.14, ease: EASE_OUT }} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/dashboard/new" className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90">
              Start with a project idea <ArrowRight className="size-4" />
            </Link>
            <Link href="/dashboard" className="inline-flex h-12 items-center rounded-lg border border-border bg-white px-5 text-sm font-semibold text-foreground transition hover:bg-muted">
              Explore the workspace
            </Link>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.22 }} className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-medium text-muted-foreground">
            {[
              'Source-linked requirements',
              'Client clarification workflow',
              'Reviewable deliverables',
            ].map((item) => <span key={item} className="inline-flex items-center gap-2"><CheckCircle2 className="size-3.5 text-brand" />{item}</span>)}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
          className="relative"
        >
          <div className="absolute -inset-4 -z-10 rounded-[28px] bg-[#e9f2ec]" />
          <div className="overflow-hidden rounded-2xl border border-[#dfe8e2] bg-white shadow-[0_18px_55px_rgba(22,58,39,0.08)]">
            <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary"><FileText className="size-[18px]" /></span>
                <div><p className="text-xs font-semibold text-foreground">Project brief preview</p><p className="mt-0.5 text-[10px] text-muted-foreground">Illustrative example · E-commerce website</p></div>
              </div>
              <span className="rounded-md border border-border px-2 py-1 text-[10px] font-semibold text-muted-foreground">DRAFT</span>
            </div>
            <div className="space-y-5 p-5 sm:p-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Original request</p>
                <blockquote className="mt-2 rounded-xl border border-border bg-[#f8faf8] px-4 py-3 text-[13px] leading-relaxed text-foreground">
                  “Build an online store where customers can browse products and pay by card. The design should feel modern.”
                </blockquote>
              </div>
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-foreground">Requirement review</p>
                  <span className="text-[10px] text-muted-foreground">3 example findings</span>
                </div>
                <div className="space-y-2">
                  {EXAMPLE_REQUIREMENTS.map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.label} className="flex items-center gap-3 rounded-lg border border-border px-3 py-3">
                        <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${item.tone}`}><Icon className="size-4" /></span>
                        <p className="min-w-0 flex-1 text-xs font-medium text-foreground">{item.label}</p>
                        <span className={`shrink-0 text-[10px] font-semibold ${item.tone.split(' ')[0]}`}>{item.status}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="rounded-xl border border-[#d8e9df] bg-[#f3f8f5] p-4">
                <div className="flex items-center gap-2 text-[11px] font-semibold text-primary"><ShieldCheck className="size-4" /> Evidence stays attached</div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Confirmed items retain the exact wording from the request. Missing details are surfaced as decisions, not silently filled in.</p>
                <div className="mt-3 flex items-center gap-2 border-t border-[#d8e9df] pt-3 text-[11px] font-medium text-primary"><FileCheck2 className="size-3.5" /> Review before approval</div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-[10px] text-muted-foreground">Illustrative interface preview — not a live analysis result.</p>
        </motion.div>
      </div>
    </section>
  )
}
