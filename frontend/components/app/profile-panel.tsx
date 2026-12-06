'use client'

import { useState } from 'react'
import { BriefcaseBusiness, Check, FileText, UserRound } from 'lucide-react'
import { actions, useAppState } from '@/lib/store'
import type { Role } from '@/lib/types'
import { initials } from './sidebar'
import { cn } from '@/lib/utils'

export function ProfilePanel() {
  const { profile, briefs } = useAppState()
  const [name, setName] = useState(profile.name)
  const [role, setRole] = useState<Role>(profile.role)
  const [saved, setSaved] = useState(false)

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextName = name.trim()
    if (!nextName) return
    actions.saveProfile({ name: nextName, role })
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-6 shadow-sm sm:flex-row sm:items-center">
        <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-secondary text-xl font-bold text-primary ring-1 ring-[#c8e2d5]">
          {initials(profile.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Workspace profile</p>
          <h2 className="mt-1 truncate text-xl font-semibold tracking-tight">{profile.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{profile.role === 'client' ? 'Client / Project owner' : 'Freelancer / Builder'}</p>
        </div>
        <div className="rounded-xl border border-border bg-background px-4 py-3">
          <p className="text-[11px] font-medium text-muted-foreground">Saved briefs</p>
          <p className="mt-1 text-xl font-semibold tabular-nums">{briefs.length}</p>
        </div>
      </section>

      <form onSubmit={save} className="rounded-2xl border border-border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary"><UserRound className="size-4" /></span>
          <div>
            <h3 className="text-sm font-semibold">Personal details</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">Update how your profile appears in this workspace.</p>
          </div>
        </div>
        <div className="mt-5 max-w-xl space-y-2">
          <label htmlFor="profile-name" className="text-xs font-semibold text-foreground">Display name</label>
          <input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} className="h-11 w-full rounded-lg border border-input bg-white px-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15" />
        </div>
        <fieldset className="mt-6">
          <legend className="text-xs font-semibold text-foreground">Workspace role</legend>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {([
              { value: 'client' as const, title: 'Client / Project owner', body: 'Create briefs, resolve questions and approve scope.', icon: UserRound },
              { value: 'freelancer' as const, title: 'Freelancer / Builder', body: 'Review requests, inspect evidence and prepare for delivery.', icon: BriefcaseBusiness },
            ]).map((option) => {
              const Icon = option.icon
              const selected = role === option.value
              return (
                <label key={option.value} className={cn('flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors', selected ? 'border-brand bg-secondary/50 ring-1 ring-brand/20' : 'border-border hover:bg-muted/50')}>
                  <input type="radio" name="profile-role" value={option.value} checked={selected} onChange={() => setRole(option.value)} className="sr-only" />
                  <span className={cn('mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg', selected ? 'bg-primary text-white' : 'bg-muted text-muted-foreground')}><Icon className="size-4" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-xs font-semibold">{option.title}</span><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{option.body}</span></span>
                  {selected && <Check className="size-4 shrink-0 text-primary" />}
                </label>
              )
            })}
          </div>
        </fieldset>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-xs text-muted-foreground">Changes are saved in this browser for the current demo.</p>
          <button type="submit" className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-white transition hover:bg-primary/90">
            {saved ? <Check className="size-4" /> : <UserRound className="size-4" />}
            {saved ? 'Profile saved' : 'Save profile'}
          </button>
        </div>
      </form>

      <section className="rounded-2xl border border-border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground"><FileText className="size-4" /></span>
          <div><h3 className="text-sm font-semibold">Profile data</h3><p className="mt-0.5 text-xs text-muted-foreground">Current local workspace context</p></div>
        </div>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          <div><dt className="text-xs text-muted-foreground">Account name</dt><dd className="mt-1 text-sm font-medium">{profile.name}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Active role</dt><dd className="mt-1 text-sm font-medium">{profile.role === 'client' ? 'Client / Project owner' : 'Freelancer / Builder'}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Briefs in this browser</dt><dd className="mt-1 text-sm font-medium tabular-nums">{briefs.length}</dd></div>
          <div><dt className="text-xs text-muted-foreground">Authentication</dt><dd className="mt-1 text-sm font-medium">Demo workspace — no sign-in provider</dd></div>
        </dl>
      </section>
    </div>
  )
}
