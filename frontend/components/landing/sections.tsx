'use client'

import { motion } from 'framer-motion'
import { Link } from '@/components/navigation/link'
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  CircleHelp,
  ClipboardCheck,
  ClipboardList,
  FileCheck2,
  FileSearch,
  ListChecks,
  MessageSquareText,
  ScanSearch,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { LogoMark } from '@/components/brand/logo'
import { ScrollReveal, staggerContainer, staggerItem, EASE_OUT } from '@/components/motion/primitives'

function SectionHead({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <ScrollReveal className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center">
      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">{eyebrow}</span>
      <h2 className="text-[30px] leading-tight font-semibold tracking-[-0.035em] text-balance text-foreground md:text-[38px]">{title}</h2>
      {body && <p className="max-w-xl text-sm leading-[1.8] text-muted-foreground sm:text-base">{body}</p>}
    </ScrollReveal>
  )
}

const FEATURES = [
  { icon: FileSearch, title: 'Requirement extraction', body: 'Turn the original project request into individual, reviewable requirements.' },
  { icon: ScanSearch, title: 'Clarity classification', body: 'Separate confirmed details, unclear statements and decisions that are still missing.' },
  { icon: MessageSquareText, title: 'Targeted clarifications', body: 'Give clients focused questions that resolve uncertainty before work starts.' },
  { icon: ShieldCheck, title: 'Source-level evidence', body: 'Keep exact request quotes alongside the requirements they support.' },
  { icon: ListChecks, title: 'Deliverables checklist', body: 'Translate agreed scope into a checklist that can be reviewed and tracked.' },
  { icon: ClipboardCheck, title: 'Human approval', body: 'Keep the final scope reviewable and let the client approve the brief.' },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="What BriefReady does" title="From an informal request to a reviewable scope" body="A practical workflow for making project expectations explicit before estimates and delivery begin." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.article key={feature.title} variants={staggerItem} whileHover={{ y: -2, transition: { duration: 0.16, ease: EASE_OUT } }} className="rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-md sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><Icon className="size-[18px]" /></span>
                  <span className="font-mono text-[10px] text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-muted-foreground">{feature.body}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

const EVIDENCE_STATES = [
  { icon: CheckCircle2, label: 'Confirmed', title: 'Product browsing', detail: '“Customers can browse products”', note: 'A supporting quote is available.', tone: 'border-[#d7e9df] bg-[#f3f8f5] text-[#176847]' },
  { icon: MessageSquareText, label: 'Unclear', title: 'Visual direction', detail: '“The design should feel modern”', note: 'Ask for examples or measurable criteria.', tone: 'border-[#f0e3c9] bg-[#fff9ed] text-[#93600e]' },
  { icon: CircleHelp, label: 'Missing', title: 'Payment provider', detail: 'No provider named in the request', note: 'A decision is needed; do not assume one.', tone: 'border-border bg-[#f6f7f7] text-[#56635d]' },
]

export function ResultsBand() {
  return (
    <section id="evidence" className="scroll-mt-20 bg-[#f6f8f7] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">The evidence model</span>
            <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground text-balance md:text-[38px]">Clear labels. Traceable decisions.</h2>
            <p className="mt-4 text-sm leading-[1.8] text-muted-foreground">BriefReady does not treat every extracted statement as a confirmed requirement. Each item is classified by the evidence available in the original request.</p>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#d7e9df] bg-white p-4">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-xs leading-relaxed text-muted-foreground">AI can organize and flag information. The client still reviews the questions and approves the final scope.</p>
            </div>
          </div>
          <div className="space-y-3">
            {EVIDENCE_STATES.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.article key={item.label} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="rounded-xl border border-border bg-white p-4 shadow-sm sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`flex size-9 items-center justify-center rounded-lg border ${item.tone}`}><Icon className="size-4" /></span>
                      <div><p className="text-sm font-semibold text-foreground">{item.title}</p><p className="mt-0.5 text-[11px] text-muted-foreground">{item.label} requirement</p></div>
                    </div>
                    <span className={`rounded-md border px-2.5 py-1 text-[10px] font-semibold ${item.tone}`}>{item.label}</span>
                  </div>
                  <blockquote className="mt-4 border-l-2 border-border pl-3 text-xs leading-relaxed text-foreground">{item.detail}</blockquote>
                  <p className="mt-2 text-[11px] text-muted-foreground">{item.note}</p>
                </motion.article>
              )
            })}
            <p className="px-1 text-[10px] text-muted-foreground">Illustrative example to explain the classification model.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  { icon: PenIcon, title: 'Submit the idea', body: 'The client describes the project in their own words.' },
  { icon: ScanSearch, title: 'Extract requirements', body: 'The request is separated into individual requirements.' },
  { icon: FileSearch, title: 'Classify evidence', body: 'Each item is marked confirmed, unclear or missing.' },
  { icon: MessageSquareText, title: 'Resolve questions', body: 'The client answers focused clarification questions.' },
  { icon: ClipboardList, title: 'Review the brief', body: 'The scope and deliverables are organized for review.' },
  { icon: ShieldCheck, title: 'Approve and export', body: 'The client approves the baseline and shares the output.' },
]

function PenIcon(props: React.ComponentProps<typeof ClipboardList>) {
  return <FileCheck2 {...props} />
}

export function Process() {
  return (
    <section id="process" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="How it works" title="A deliberate path from idea to approval" body="Six connected steps keep the original request, open decisions and approved scope in one place." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.article key={step.title} variants={staggerItem} className="relative rounded-xl border border-border bg-[#fbfcfb] p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><Icon className="size-[18px]" /></span>
                  <span className="font-mono text-[11px] text-muted-foreground">STEP 0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-sm font-semibold">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-muted-foreground">{step.body}</p>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export function Testimonial() {
  return (
    <section className="bg-[#f6f8f7] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">The output</span>
            <h2 className="mt-3 text-[30px] leading-tight font-semibold tracking-[-0.035em] text-foreground text-balance md:text-[38px]">A brief both sides can actually review.</h2>
            <p className="mt-4 text-sm leading-[1.8] text-muted-foreground">The result is not just a block of AI-generated text. It is a structured record of requirements, supporting evidence, unresolved questions and deliverables.</p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-border px-5 py-4">
              <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary"><FileCheck2 className="size-4" /></span>
              <div className="min-w-0 flex-1"><p className="text-xs font-semibold">Project brief</p><p className="mt-0.5 text-[10px] text-muted-foreground">Example output structure</p></div>
              <span className="rounded-md bg-[#fff7e8] px-2 py-1 text-[10px] font-semibold text-[#93600e]">Awaiting review</span>
            </div>
            <div className="grid gap-0 sm:grid-cols-2">
              <div className="border-b border-border p-5 sm:border-r">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Scope summary</p>
                <p className="mt-2 text-sm font-semibold">E-commerce website</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">A concise summary of the project intent and the requirements identified from the source request.</p>
              </div>
              <div className="border-b border-border p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Requirement evidence</p>
                <div className="mt-3 space-y-2">
                  <p className="flex items-center gap-2 text-xs"><CheckCircle2 className="size-3.5 text-brand" /> Confirmed items with quotes</p>
                  <p className="flex items-center gap-2 text-xs"><MessageSquareText className="size-3.5 text-[#b7791f]" /> Unclear wording to resolve</p>
                  <p className="flex items-center gap-2 text-xs"><CircleHelp className="size-3.5 text-muted-foreground" /> Missing decisions to discuss</p>
                </div>
              </div>
              <div className="p-5 sm:border-r">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Open clarifications</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Questions remain visible until the client provides an answer.</p>
              </div>
              <div className="p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Deliverables</p>
                <div className="mt-3 space-y-2">
                  {['Catalog and product pages', 'Cart and checkout flow', 'Payment setup'].map((item) => <p key={item} className="flex items-center gap-2 text-xs text-foreground"><span className="size-3.5 rounded border border-input" />{item}</p>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const AUDIENCES = [
  { icon: UserRound, title: 'Clients and project owners', body: 'Describe what you want to build, answer clarifications and approve the final scope.' },
  { icon: BriefcaseBusiness, title: 'Freelancers and delivery teams', body: 'Review source-backed requirements, identify unanswered decisions and prepare a clear handoff.' },
]

export function Pricing() {
  return (
    <section id="workspace" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow="One shared workspace" title="Designed for the people defining and delivering the work" body="Clients and builders look at the same project intent, with role-appropriate actions at each stage." />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          {AUDIENCES.map((audience) => {
            const Icon = audience.icon
            return (
              <article key={audience.title} className="rounded-xl border border-border bg-white p-6 shadow-sm">
                <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary"><Icon className="size-5" /></span>
                <h3 className="mt-5 text-base font-semibold">{audience.title}</h3>
                <p className="mt-2 text-sm leading-[1.75] text-muted-foreground">{audience.body}</p>
              </article>
            )
          })}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">Current repository build: interactive frontend demo. Account authentication and persistent server-backed workspaces are not represented as live features.</p>
      </div>
    </section>
  )
}

const FAQS = [
  { q: 'Does BriefReady invent requirements?', a: 'It should not. Confirmed items need evidence from the original request. Ambiguous wording is marked unclear, and details that are not stated are surfaced as missing decisions.' },
  { q: 'Can I answer clarification questions?', a: 'Yes. The workspace includes a clarification flow where responses can be recorded against the relevant brief.' },
  { q: 'Can I edit the generated brief?', a: 'The current frontend demo supports editing brief text, recording clarification answers, updating deliverables and copying the result.' },
  { q: 'Where is demo data stored?', a: 'The current frontend demo stores its sample briefs and profile in this browser using local storage. It does not send those demo updates to the backend.' },
  { q: 'Does approving a brief mean a contract is signed?', a: 'No. Approval records agreement on the project brief in the scoping workflow. Contracts, payments and escrow are outside the core MVP scope.' },
  { q: 'Can clients and freelancers use the same workspace?', a: 'The demo supports switching between client and freelancer views. Production identity management and multi-user collaboration need a connected authentication and persistence layer.' },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-[#f6f8f7] py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <SectionHead eyebrow="Questions" title="Useful details before you begin" />
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {FAQS.map((item) => (
            <details key={item.q} className="group rounded-xl border border-border bg-white p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-foreground">
                {item.q}<span className="text-lg font-normal text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[13px] leading-[1.75] text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaFooter() {
  return (
    <footer className="bg-[#102820] text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9bd4b8]">Start with clarity</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em] text-balance md:text-4xl">Make the expectations visible before kickoff.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65">Bring a project request. Leave with a draft that can be reviewed and improved.</p>
          </div>
          <Link href="/dashboard/new" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-[#102820] transition hover:bg-[#eaf4ef]">
            Create a project brief <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-10 py-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="flex items-center gap-3"><LogoMark className="bg-white text-primary" /><span className="text-base font-semibold tracking-tight">BriefReady</span></div>
            <p className="mt-3 max-w-sm text-xs leading-[1.8] text-white/60">Evidence-backed project scoping for clients and the people who build for them.</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-white/85">Product</h3>
            <ul className="mt-3 space-y-2 text-xs text-white/60">
              <li><a className="hover:text-white" href="#features">Features</a></li>
              <li><a className="hover:text-white" href="#process">How it works</a></li>
              <li><a className="hover:text-white" href="#evidence">Evidence model</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-white/85">Workspace</h3>
            <ul className="mt-3 space-y-2 text-xs text-white/60">
              <li><Link className="hover:text-white" href="/dashboard">Overview</Link></li>
              <li><Link className="hover:text-white" href="/dashboard/new">New brief</Link></li>
              <li><Link className="hover:text-white" href="/dashboard/profile">Profile</Link></li>
              <li><Link className="hover:text-white" href="/dashboard/help">Help & support</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-[10px] text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} BriefReady</p>
          <p>Project scoping, with the evidence kept in view.</p>
        </div>
      </div>
    </footer>
  )
}
