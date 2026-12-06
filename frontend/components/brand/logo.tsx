import { ClipboardCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'relative flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-primary text-primary-foreground shadow-sm shadow-primary/15',
        className,
      )}
      aria-hidden="true"
    >
      <ClipboardCheck className="size-[19px]" strokeWidth={2.1} />
    </span>
  )
}

export function Logo({ subtitle = true, className }: { subtitle?: boolean; className?: string }) {
  return (
    <span className={cn('flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="flex min-w-0 flex-col leading-tight">
        <span className="text-[15px] font-bold tracking-[-0.035em] text-foreground">BriefReady</span>
        {subtitle && <span className="mt-0.5 text-[10px] font-medium tracking-[0.01em] text-muted-foreground">Project scoping workspace</span>}
      </span>
    </span>
  )
}
