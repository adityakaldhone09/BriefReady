'use client'

import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Link } from '@/components/navigation/link'
import { PanelLeftClose, X, ChevronRight } from 'lucide-react'
import { Logo, LogoMark } from '@/components/brand/logo'
import { openClarifications, useAppState } from '@/lib/store'
import { cn } from '@/lib/utils'
import { ACCOUNT_NAV, MAIN_NAV, type CountKey, type NavItem } from './nav-config'

export function initials(name: string) {
  return name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('')
}

function useCounts(): Record<CountKey, number> {
  const { briefs } = useAppState()
  return {
    all: briefs.length,
    pending: briefs.filter((brief) => brief.status === 'draft').length,
    clarifications: briefs.reduce((total, brief) => total + openClarifications(brief), 0),
    approved: briefs.filter((brief) => brief.status === 'approved').length,
  }
}

interface SidebarProps {
  collapsed: boolean
  onToggleCollapse: () => void
  mobileOpen: boolean
  onCloseMobile: () => void
}

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }: SidebarProps) {
  const { profile } = useAppState()
  const counts = useCounts()
  const pathname = useLocation().pathname
  const isClient = profile.role === 'client'

  const renderItem = (item: NavItem) => {
    const active = item.href === '/dashboard' ? pathname === item.href : pathname === item.href || pathname.startsWith(item.href + '/')
    const Icon = item.icon
    const label = !isClient && item.freelancerLabel ? item.freelancerLabel : item.label
    const count = item.count ? counts[item.count] : 0
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={onCloseMobile}
          aria-current={active ? 'page' : undefined}
          title={collapsed ? label : undefined}
          className={cn(
            'group relative flex min-h-10 items-center gap-3 rounded-lg px-3 text-[13px] font-medium transition-colors',
            active ? 'bg-secondary text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            collapsed && 'lg:justify-center lg:px-0',
          )}
        >
          {active && <motion.span layoutId="sidebar-active-pill" className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-brand" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
          <Icon className="relative z-10 size-[17px] shrink-0" strokeWidth={active ? 2.2 : 1.8} aria-hidden="true" />
          <span className={cn('relative z-10 min-w-0 flex-1 truncate', collapsed && 'lg:sr-only')}>{label}</span>
          {count > 0 && (
            <span className={cn('relative z-10 min-w-5 rounded-md bg-white px-1.5 py-0.5 text-center text-[10px] font-semibold tabular-nums text-muted-foreground ring-1 ring-border/70', collapsed && 'lg:hidden')}>
              {count}
            </span>
          )}
        </Link>
      </li>
    )
  }

  return (
    <>
      <div className={cn('fixed inset-0 z-40 bg-foreground/25 backdrop-blur-[2px] lg:hidden', mobileOpen ? 'block' : 'hidden')} onClick={onCloseMobile} aria-hidden="true" />
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r border-sidebar-border bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed && 'lg:w-[76px]',
        )}
        aria-label="Workspace navigation"
      >
        <div className="flex h-[72px] items-center justify-between gap-2 border-b border-sidebar-border px-5">
          <Link href="/" aria-label="BriefReady home" className={cn(collapsed && 'lg:hidden')}>
            <Logo />
          </Link>
          {collapsed && <Link href="/" aria-label="BriefReady home" className="hidden lg:mx-auto lg:block"><LogoMark /></Link>}
          <button type="button" onClick={onToggleCollapse} className={cn('hidden rounded-md p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground lg:block', collapsed && 'lg:hidden')} aria-label="Collapse sidebar">
            <PanelLeftClose className="size-4" />
          </button>
          <button type="button" onClick={onCloseMobile} className="rounded-md p-2 text-muted-foreground hover:bg-muted lg:hidden" aria-label="Close menu"><X className="size-5" /></button>
        </div>

        <div className={cn('px-5 pb-3 pt-5', collapsed && 'lg:hidden')}>
          <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">Workspace</p>
          <p className="mt-1 text-xs text-muted-foreground">{isClient ? 'Client workspace' : 'Freelancer workspace'}</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Main">
          <p className={cn('mb-2 px-3 pt-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground', collapsed && 'lg:sr-only')}>Workspace</p>
          <ul className="flex flex-col gap-1">{MAIN_NAV.map(renderItem)}</ul>
          <p className={cn('mb-2 mt-7 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground', collapsed && 'lg:sr-only')}>Account</p>
          <ul className="flex flex-col gap-1">{ACCOUNT_NAV.map(renderItem)}</ul>
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <Link href="/dashboard/profile" onClick={onCloseMobile} className={cn('flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-muted', collapsed && 'lg:justify-center lg:px-0')}>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#dceee5] text-xs font-bold text-primary ring-1 ring-[#c8e2d5]">{initials(profile.name)}</span>
            <span className={cn('min-w-0 flex-1', collapsed && 'lg:hidden')}>
              <span className="block truncate text-xs font-semibold text-foreground">{profile.name}</span>
              <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">{isClient ? 'Client / Project owner' : 'Freelancer / Builder'}</span>
            </span>
            <ChevronRight className={cn('size-3.5 text-muted-foreground', collapsed && 'lg:hidden')} />
          </Link>
        </div>
      </aside>
    </>
  )
}
