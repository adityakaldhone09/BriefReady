'use client'

import { useState } from 'react'
import { Link } from '@/components/navigation/link'
import { ArrowUpRight, Database, RotateCcw, ShieldCheck, SlidersHorizontal, UserRound } from 'lucide-react'
import { actions, useAppState } from '@/lib/store'

export function SettingsPanel() {
  const { profile, briefs } = useAppState()
  const [resetMessage, setResetMessage] = useState('')

  function resetDemo() {
    if (!window.confirm('Reset all local demo data? This restores the sample briefs and default profile in this browser.')) return
    actions.resetDemo()
    setResetMessage('Demo data has been restored in this browser.')
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><SlidersHorizontal className="size-[18px]" /></span>
          <div className="min-w-0">
            <h2 className="text-sm font-semibold">Workspace settings</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Manage your workspace identity and data. Profile details are kept separate from general workspace settings.</p>
          </div>
        </div>
        <Link href="/dashboard/profile" className="mt-5 flex items-center gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-muted/50">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><UserRound className="size-4" /></span>
          <span className="min-w-0 flex-1"><span className="block text-xs font-semibold text-foreground">Profile and role</span><span className="mt-1 block text-[11px] text-muted-foreground">Signed in locally as {profile.name} · {profile.role === 'client' ? 'Client / Project owner' : 'Freelancer / Builder'}</span></span>
          <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
        </Link>
      </section>

      <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary"><Database className="size-[18px]" /></span>
          <div>
            <h2 className="text-sm font-semibold">Demo data and storage</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">This frontend build uses browser local storage for sample briefs, answers, profile details and deliverable updates. It does not send these changes to the backend.</p>
          </div>
        </div>
        <dl className="mt-5 grid gap-4 rounded-xl bg-[#f7f9f8] p-4 sm:grid-cols-3">
          <div><dt className="text-[11px] text-muted-foreground">Stored briefs</dt><dd className="mt-1 text-lg font-semibold tabular-nums">{briefs.length}</dd></div>
          <div><dt className="text-[11px] text-muted-foreground">Storage scope</dt><dd className="mt-1 text-sm font-semibold">This browser</dd></div>
          <div><dt className="text-[11px] text-muted-foreground">Backend sync</dt><dd className="mt-1 text-sm font-semibold">Not connected</dd></div>
        </dl>
        {resetMessage && <p role="status" className="mt-4 text-xs font-medium text-primary">{resetMessage}</p>}
        <button type="button" onClick={resetDemo} className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-[#e8c9c4] px-4 text-xs font-semibold text-destructive transition-colors hover:bg-red-50">
          <RotateCcw className="size-3.5" /> Reset demo data
        </button>
      </section>

      <section className="flex items-start gap-3 rounded-xl border border-[#d7e9df] bg-[#f3f8f5] p-5">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
        <div>
          <h2 className="text-xs font-semibold text-foreground">Human approval remains in control</h2>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">BriefReady helps organize requirements and evidence. A person must review the outstanding decisions and approve the brief before it is treated as the agreed scope.</p>
        </div>
      </section>
    </div>
  )
}
