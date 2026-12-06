'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Link } from '@/components/navigation/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Bell, CalendarDays, ChevronDown, LogOut, Menu, PanelLeftOpen, UserRound, Settings, CircleHelp } from 'lucide-react'
import { actions, openClarifications, useAppState } from '@/lib/store'
import type { Period } from '@/lib/types'
import { cn } from '@/lib/utils'
import { PAGE_TITLES } from './nav-config'
import { initials } from './sidebar'

const PERIODS: { value: Period; label: string }[] = [
  { value: 'this-month', label: 'This month' },
  { value: 'last-30', label: 'Last 30 days' },
  { value: 'all-time', label: 'All time' },
]

function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) close()
    }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])
  return ref
}

interface TopbarProps {
  collapsed: boolean
  onExpand: () => void
  onOpenMobile: () => void
}

export function Topbar({ collapsed, onExpand, onOpenMobile }: TopbarProps) {
  const pathname = useLocation().pathname
  const { period, briefs, profile } = useAppState()
  const [menu, setMenu] = useState<'period' | 'notifications' | 'profile' | null>(null)
  const close = useCallback(() => setMenu(null), [])
  const ref = useDismiss(menu !== null, close)

  const briefMatch = pathname.match(/^\/dashboard\/briefs\/(.+)$/)
  const current = briefMatch
    ? briefs.find((brief) => brief.id === decodeURIComponent(briefMatch[1]))?.title ?? 'Brief details'
    : PAGE_TITLES[pathname] ?? 'Overview'

  const notifications = briefs
    .filter((brief) => openClarifications(brief) > 0 || brief.status === 'approved')
    .slice(0, 4)
    .map((brief) => ({
      id: brief.id,
      text: brief.status === 'approved'
        ? `${brief.title} is approved and ready to share.`
        : `${openClarifications(brief)} open question${openClarifications(brief) > 1 ? 's' : ''} on ${brief.title}.`,
    }))

  const roleLabel = profile.role === 'client' ? 'Client workspace' : 'Freelancer workspace'

  return (
    <header className="sticky top-0 z-30 flex h-[68px] items-center gap-3 border-b border-border bg-white/95 px-4 sm:px-6 lg:px-8">
      <button type="button" onClick={onOpenMobile} className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden" aria-label="Open menu"><Menu className="size-[18px]" /></button>
      {collapsed && <button type="button" onClick={onExpand} className="hidden rounded-lg p-2 text-muted-foreground hover:bg-muted lg:block" aria-label="Expand sidebar"><PanelLeftOpen className="size-[18px]" /></button>}

      <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
        <ol className="flex items-center gap-2 text-sm">
          <li className="hidden sm:block"><Link href="/dashboard" className="text-muted-foreground transition hover:text-foreground">Workspace</Link></li>
          <li className="hidden text-border sm:block" aria-hidden="true">/</li>
          <li className="truncate font-semibold text-foreground" aria-current="page">{current}</li>
        </ol>
      </nav>

      <div ref={ref} className="flex items-center gap-1.5 sm:gap-2.5">
        {pathname === '/dashboard' && (
          <div className="relative hidden md:block">
            <button type="button" onClick={() => setMenu(menu === 'period' ? null : 'period')} aria-expanded={menu === 'period'} aria-haspopup="listbox" className="flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-xs font-medium text-foreground transition hover:bg-muted">
              <CalendarDays className="size-3.5 text-muted-foreground" aria-hidden="true" />
              {PERIODS.find((item) => item.value === period)?.label}
              <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
            </button>
            <AnimatePresence>
              {menu === 'period' && (
                <motion.ul initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} role="listbox" aria-label="Reporting period" className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-border bg-white p-1 shadow-lg shadow-slate-900/10">
                  {PERIODS.map((item) => <li key={item.value}><button type="button" role="option" aria-selected={item.value === period} onClick={() => { actions.setPeriod(item.value); close() }} className={cn('w-full rounded-lg px-3 py-2 text-left text-xs transition hover:bg-muted', item.value === period && 'bg-secondary font-semibold text-primary')}>{item.label}</button></li>)}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="relative">
          <button type="button" onClick={() => setMenu(menu === 'notifications' ? null : 'notifications')} aria-expanded={menu === 'notifications'} aria-label={`Notifications, ${notifications.length} items`} className="relative rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground">
            <Bell className="size-[18px]" />
            {notifications.length > 0 && <span className="absolute right-1 top-1 size-1.5 rounded-full bg-brand ring-2 ring-white" />}
          </button>
          <AnimatePresence>
            {menu === 'notifications' && (
              <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} className="absolute right-0 top-full mt-2 w-[min(340px,calc(100vw-32px))] rounded-xl border border-border bg-white p-2 shadow-lg shadow-slate-900/10">
                <div className="px-3 py-2"><p className="text-sm font-semibold">Notifications</p><p className="text-xs text-muted-foreground">Recent activity across your briefs</p></div>
                <ul className="flex flex-col gap-1">
                  {notifications.map((item) => <li key={item.id}><Link href={`/dashboard/briefs/${item.id}`} onClick={close} className="block rounded-lg px-3 py-2.5 text-xs leading-relaxed text-foreground transition hover:bg-muted">{item.text}</Link></li>)}
                  {notifications.length === 0 && <li className="px-3 py-4 text-center text-xs text-muted-foreground">You’re all caught up.</li>}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <span className="mx-1 hidden h-8 w-px bg-border sm:block" aria-hidden="true" />

        <div className="relative">
          <button type="button" onClick={() => setMenu(menu === 'profile' ? null : 'profile')} aria-expanded={menu === 'profile'} aria-haspopup="menu" className="flex items-center gap-2 rounded-lg p-1.5 text-left transition hover:bg-muted">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#dceee5] text-[11px] font-bold text-primary ring-1 ring-[#c8e2d5]">{initials(profile.name)}</span>
            <span className="hidden min-w-0 sm:block"><span className="block max-w-[135px] truncate text-xs font-semibold text-foreground">{profile.name}</span><span className="mt-0.5 block text-[10px] text-muted-foreground">{roleLabel}</span></span>
            <ChevronDown className="hidden size-3.5 text-muted-foreground sm:block" />
          </button>
          <AnimatePresence>
            {menu === 'profile' && (
              <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} role="menu" className="absolute right-0 top-full mt-2 w-60 rounded-xl border border-border bg-white p-2 shadow-lg shadow-slate-900/10">
                <div className="flex items-center gap-3 border-b border-border px-2 pb-3 pt-1">
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-xs font-bold text-primary">{initials(profile.name)}</span>
                  <span className="min-w-0"><span className="block truncate text-sm font-semibold">{profile.name}</span><span className="block text-xs text-muted-foreground">{roleLabel}</span></span>
                </div>
                <div className="mt-1 flex flex-col gap-0.5">
                  <Link href="/dashboard/profile" onClick={close} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-foreground hover:bg-muted"><UserRound className="size-4 text-muted-foreground" />Profile</Link>
                  <Link href="/dashboard/settings" onClick={close} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-foreground hover:bg-muted"><Settings className="size-4 text-muted-foreground" />Settings</Link>
                  <Link href="/dashboard/help" onClick={close} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-foreground hover:bg-muted"><CircleHelp className="size-4 text-muted-foreground" />Help & support</Link>
                  <div className="my-1 border-t border-border" />
                  <Link href="/" onClick={close} className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs text-destructive hover:bg-red-50"><LogOut className="size-4" />Exit workspace</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  )
}
