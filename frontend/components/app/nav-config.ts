import {
  CheckCircle2,
  ClipboardCheck,
  FolderKanban,
  HelpCircle,
  LayoutGrid,
  MessageSquareText,
  PlusSquare,
  Settings,
  UserRound,
  type LucideIcon,
} from 'lucide-react'

export type CountKey = 'all' | 'pending' | 'clarifications' | 'approved'

export interface NavItem {
  href: string
  label: string
  freelancerLabel?: string
  icon: LucideIcon
  count?: CountKey
}

export const MAIN_NAV: NavItem[] = [
  { href: '/dashboard', label: 'Overview', icon: LayoutGrid },
  { href: '/dashboard/new', label: 'New project brief', freelancerLabel: 'Audit a request', icon: PlusSquare },
  { href: '/dashboard/briefs', label: 'My briefs', freelancerLabel: 'Client briefs', icon: FolderKanban, count: 'all' },
  { href: '/dashboard/pending', label: 'Pending approvals', freelancerLabel: 'Awaiting client', icon: ClipboardCheck, count: 'pending' },
  { href: '/dashboard/clarifications', label: 'Clarifications', icon: MessageSquareText, count: 'clarifications' },
  { href: '/dashboard/approved', label: 'Approved briefs', freelancerLabel: 'Ready to build', icon: CheckCircle2, count: 'approved' },
]

export const ACCOUNT_NAV: NavItem[] = [
  { href: '/dashboard/profile', label: 'Profile', icon: UserRound },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  { href: '/dashboard/help', label: 'Help & support', icon: HelpCircle },
]

export const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Overview',
  '/dashboard/new': 'Create a project brief',
  '/dashboard/briefs': 'My briefs',
  '/dashboard/pending': 'Pending approvals',
  '/dashboard/clarifications': 'Clarifications',
  '/dashboard/approved': 'Approved briefs',
  '/dashboard/profile': 'Your profile',
  '/dashboard/settings': 'Settings',
  '/dashboard/help': 'Help & support',
}
