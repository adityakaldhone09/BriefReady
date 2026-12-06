'use client'

import { useState } from 'react'
import { Link } from '@/components/navigation/link'
import { Link } from '@/components/navigation/link'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  HelpCircle,
  MessageSquareText,
  PackageCheck,
  RefreshCw,
  ArrowUpRight,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react'
import {
  AnimatedCounter,
  EASE_OUT,
  SkeletonGlassCard,
  staggerContainer,
  staggerItem,
  useShimmerReveal,
} from '@/components/motion/primitives'
import { filterByPeriod, openClarifications, useAppState } from '@/lib/store'
import { cn } from '@/lib/utils'
import { ClarityChart, DeliverableProgress, RequirementMixChart, ScopeTimelineChart } from './overview-charts'

function greeting(date: Date) {
  const h = date.getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const fmt = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: d.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined })

interface Stat {
  title: string
  value: number
  description: string
  footnote: string
  icon: LucideIcon
  tone: 'brand' | 'warning'
}

export function Overview() {
  const { briefs, period, profile } = useAppState()
  const [refreshKey, setRefreshKey] = useState(0)
  const ready = useShimmerReveal(refreshKey, 360)

  const scoped = filterByPeriod(briefs, period)
  const reqs = scoped.flatMap((b) => b.requirements)
  const now = new Date()
  const start =
    period === 'this-month'
      ? new Date(now.getFullYear(), now.getMonth(), 1)
      : period === 'last-30'
        ? new Date(now.getTime() - 30 * 86400000)
        : new Date(Math.min(...briefs.map((b) => +new Date(b.createdAt)), +now))

  const stats: Stat[] = [
    { title: 'Total Briefs', value: scoped.length, description: 'Project briefs in your workspace', footnote: 'Across this reporting period', icon: FileText, tone: 'brand' },
    { title: 'Confirmed Requirements', value: reqs.filter((r) => r.status === 'confirmed').length, description: 'Verified in the source request', footnote: 'Evidence-backed scope', icon: CheckCircle2, tone: 'brand' },
    { title: 'Unclear Requirements', value: reqs.filter((r) => r.status === 'unclear').length, description: 'Need a client decision', footnote: 'Review before kickoff', icon: AlertTriangle, tone: 'warning' },
    { title: 'Missing Requirements', value: reqs.filter((r) => r.status === 'missing').length, description: 'Important details not specified', footnote: 'No source evidence available', icon: HelpCircle, tone: 'warning' },
    { title: 'Pending Clarifications', value: scoped.reduce((n, b) => n + openClarifications(b), 0), description: 'Questions waiting for answers', footnote: 'Keep decisions moving', icon: MessageSquareText, tone: 'warning' },
    { title: 'Completed Deliverables', value: scoped.flatMap((b) => b.deliverables).filter((d) => d.done).length, description: 'Outputs checked off as done', footnote: 'Across your saved briefs', icon: PackageCheck, tone: 'brand' },
  ]

  return (
    <div className="flex w-full flex-col gap-5">
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="relative flex min-h-[132px] flex-col justify-center overflow-hidden rounded-2xl border border-border bg-white px-6 py-6 text-foreground shadow-sm md:px-8 md:py-7"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full border border-primary-foreground/10" aria-hidden="true" />
        <motion.div
          animate={{ scale: [1, 1.04, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-8 top-10 size-56 rounded-full border border-primary-foreground/15"
          aria-hidden="true"
        />
        <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
              Workspace overview
              <span className="size-1.5 animate-pulse rounded-full bg-chart-4" aria-hidden="true" />
            </p>
            <h1 className="mt-2 text-balance text-[26px] font-semibold tracking-[-0.035em] md:text-[30px]">
              {greeting(now)}, {profile.name.split(' ')[0]}
            </h1>
            <p className="mt-1.5 text-pretty text-sm text-muted-foreground">
              Transform unclear client ideas into structured, evidence-backed project briefs.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-medium whitespace-nowrap text-muted-foreground">
              {fmt(start)} – {fmt(now)}
            </span>
            <motion.button
              type="button"
              onClick={() => setRefreshKey((k) => k + 1)}
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-4 py-2 text-xs font-semibold text-foreground shadow-sm transition hover:bg-muted"
            >
              <motion.span
                key={refreshKey}
                initial={{ rotate: 0 }}
                animate={{ rotate: refreshKey > 0 ? 360 : 0 }}
                transition={{ duration: 0.5, ease: EASE_OUT }}
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
              </motion.span>
              Refresh
            </motion.button>
          </div>
        </div>
      </motion.section>

      <AnimatePresence mode="wait">
        {!ready ? (
          <motion.section
            key={`skeleton-${refreshKey}`}
            initial={{ opacity: 0.5 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-label="Loading key metrics"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <SkeletonGlassCard key={idx} className="min-h-[142px]" />
            ))}
          </motion.section>
        ) : (
          <motion.section
            key={`metrics-${refreshKey}`}
            aria-label="Key metrics"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {stats.map((s) => (
              <motion.article
                key={s.title}
                variants={staggerItem}
                whileHover={{ y: -3, transition: { duration: 0.18, ease: EASE_OUT } }}
                className={cn(
                  'relative flex min-h-[142px] flex-col overflow-hidden rounded-xl border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md',
                  s.tone === 'brand' ? 'border-t-brand' : 'border-t-warning',
                )}
              >
                <div className="flex items-start justify-between gap-2.5">
                  <h2 className="text-xs font-semibold">{s.title}</h2>
                  <span
                    className={cn(
                      'flex size-8 items-center justify-center rounded-lg backdrop-blur-xs',
                      s.tone === 'brand' ? 'bg-secondary/90 text-brand' : 'bg-warning-soft/90 text-warning',
                    )}
                  >
                    <s.icon className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2 text-[26px] leading-none font-bold tabular-nums">
                  <AnimatedCounter value={s.value} duration={0.7} />
                </p>
                <p className="mt-2 text-xs text-muted-foreground">{s.description}</p>
                <p className="mt-auto pt-3 text-[11px] text-muted-foreground">{s.footnote}</p>
              </motion.article>
            ))}
          </motion.section>
        )}
      </AnimatePresence>

      <motion.section
        aria-label="Analytics"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: ready ? 1 : 0.35, y: ready ? 0 : 8 }}
        transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT }}
        className="grid gap-4 lg:grid-cols-3"
      >
        <RequirementMixChart briefs={scoped} />
        <ClarityChart briefs={scoped} />
        <DeliverableProgress briefs={scoped} />
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: ready ? 1 : 0.35, y: ready ? 0 : 8 }}
        transition={{ duration: 0.4, delay: 0.18, ease: EASE_OUT }}
      >
        <ScopeTimelineChart briefs={scoped} />
      </motion.div>

      <section className="overflow-hidden rounded-xl border border-border bg-white shadow-sm" aria-labelledby="recent-briefs-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div><h2 id="recent-briefs-heading" className="text-sm font-semibold">Recent briefs</h2><p className="mt-1 text-xs text-muted-foreground">Pick up where you left off.</p></div>
          <Link href="/dashboard/briefs" className="inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:text-brand">View all <ArrowUpRight className="size-3.5" /></Link>
        </div>
        {briefs.length > 0 ? (
          <div className="divide-y divide-border">
            {[...briefs].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)).slice(0, 4).map((brief) => {
              const confirmed = brief.requirements.filter((item) => item.status === 'confirmed').length
              const unresolved = openClarifications(brief)
              return (
                <Link key={brief.id} href={'/dashboard/briefs/' + brief.id} className="flex flex-wrap items-center gap-3 px-5 py-3.5 transition hover:bg-muted/50 sm:flex-nowrap">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><FileText className="size-4" /></span>
                  <span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-foreground">{brief.title}</span><span className="mt-1 block text-[11px] text-muted-foreground">{brief.id} · {confirmed} confirmed requirements</span></span>
                  <span className={cn('rounded-full px-2.5 py-1 text-[10px] font-semibold', brief.status === 'approved' ? 'bg-secondary text-primary' : 'bg-warning-soft text-warning-foreground')}>{brief.status === 'approved' ? 'Approved' : unresolved ? unresolved + ' open questions' : 'Draft'}</span>
                  <ArrowUpRight className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="px-5 py-10 text-center"><p className="text-sm font-medium">No briefs yet</p><p className="mt-1 text-xs text-muted-foreground">Create your first brief to see it here.</p><Link href="/dashboard/new" className="mt-3 inline-flex rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white">Create a brief</Link></div>
        )}
      </section>
    </div>
  )
}
