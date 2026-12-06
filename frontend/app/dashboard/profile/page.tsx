import { ProfilePanel } from '@/components/app/profile-panel'

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Account</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">Your profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage your display name and the workspace role used throughout BriefReady.</p>
      </div>
      <ProfilePanel />
    </div>
  )
}
