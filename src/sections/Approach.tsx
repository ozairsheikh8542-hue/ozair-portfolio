import type { ComponentType } from 'react'
import {
  Compass,
  FileText,
  GitBranch,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

interface EngineeringStage {
  id: string
  index: string
  phaseLabel: string
  title: string
  description: string
  activities: readonly string[]
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
}

const ENGINEERING_STAGES: readonly EngineeringStage[] = [
  {
    id: 'discovery-requirements',
    index: '01',
    phaseLabel: 'Stage 01',
    title: 'DISCOVERY & REQUIREMENTS',
    description:
      'Understand business objectives, existing workflows, operational challenges and technical requirements.',
    activities: [
      'Understand business processes',
      'Identify repetitive tasks',
      'Gather functional requirements',
      'Define expected outcomes',
    ],
    icon: Compass,
  },
  {
    id: 'workflow-analysis',
    index: '02',
    phaseLabel: 'Stage 02',
    title: 'WORKFLOW ANALYSIS',
    description:
      'Map how information moves through a business process and identify suitable automation opportunities.',
    activities: [
      'Identify triggers and actions',
      'Map decision points',
      'Identify data sources',
      'Consider failure scenarios',
    ],
    icon: GitBranch,
  },
  {
    id: 'system-architecture',
    index: '03',
    phaseLabel: 'Stage 03',
    title: 'SYSTEM ARCHITECTURE',
    description:
      'Design the technical structure before implementation.',
    activities: [
      'Plan workflow architecture',
      'Define API interactions',
      'Design data flows',
      'Select appropriate AI components',
      'Plan validation and fallback handling',
    ],
    icon: Layers,
  },
  {
    id: 'development-integration',
    index: '04',
    phaseLabel: 'Stage 04',
    title: 'DEVELOPMENT & INTEGRATION',
    description:
      'Build modular automation workflows and connect the required applications and AI services.',
    activities: [
      'Build automation workflows',
      'Configure AI agents',
      'Integrate REST APIs and webhooks',
      'Connect CRM and business systems',
      'Implement required business logic',
    ],
    icon: Wrench,
  },
  {
    id: 'testing-validation',
    index: '05',
    phaseLabel: 'Stage 05',
    title: 'TESTING & VALIDATION',
    description:
      'Validate system behavior across normal scenarios, edge cases and integration failures.',
    activities: [
      'Test workflow execution',
      'Validate incoming and outgoing data',
      'Check error handling',
      'Test duplicate prevention where needed',
      'Verify connected systems',
    ],
    icon: ShieldCheck,
  },
  {
    id: 'documentation-improvement',
    index: '06',
    phaseLabel: 'Stage 06',
    title: 'DOCUMENTATION & IMPROVEMENT',
    description:
      'Document the implementation, identify limitations and establish opportunities for improvement.',
    activities: [
      'Document workflows',
      'Record important configuration details',
      'Identify system limitations',
      'Recommend improvements',
      'Prepare clear technical handover information',
    ],
    icon: FileText,
  },
]

export function Approach() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-border-subtle bg-bg-primary py-20 sm:scroll-mt-[4.5rem] sm:py-24 lg:py-28"
    >
      <div className="container-shell">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.46, ease: enterEase }}
          className="max-w-2xl"
        >
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent-primary" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
              MY ENGINEERING APPROACH
            </span>
          </div>

          <h2
            id="process-heading"
            className="font-display text-[1.875rem] font-semibold leading-[1.14] tracking-[-0.025em] text-text-primary sm:text-[2.35rem] lg:text-[2.65rem]"
          >
            From Business Problems to Intelligent Systems.
          </h2>

          <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.7] text-text-secondary sm:text-[17px]">
            I follow a structured engineering approach to understand business
            requirements, design reliable systems, connect applications and
            validate automation workflows.
          </p>
        </motion.div>

        {/* Responsive Timeline (Vertical on Mobile, 2-Col Tablet, 3-Col Desktop) */}
        <div className="relative mt-12">
          {/* Vertical Spine on Small Viewports */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-3 top-6 w-px bg-border-subtle md:hidden"
          />

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3 lg:gap-7">
            {ENGINEERING_STAGES.map((stage, index) => {
              const Icon = stage.icon

              return (
                <motion.li
                  key={stage.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.44,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                    ease: enterEase,
                  }}
                  className="relative min-w-0 pl-9 md:pl-0"
                >
                  {/* Mobile Timeline Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-5 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-accent-primary/45 bg-bg-card font-mono text-[10px] font-semibold text-accent-text shadow-xs md:hidden"
                  >
                    {stage.index}
                  </span>

                  <article className="group flex h-full min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/45 hover:shadow-[var(--glow-accent)] sm:p-6">
                    <div>
                      {/* Stage Top Bar: Icon & Number Track */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent-text transition-colors duration-200 group-hover:border-accent-primary/40">
                          <Icon className="h-5 w-5" aria-hidden={true} />
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="hidden font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-text-muted md:inline">
                            {stage.phaseLabel}
                          </span>
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center rounded-full border border-border-subtle bg-bg-primary/70 px-2.5 py-0.5 font-mono text-xs font-semibold text-accent-text"
                          >
                            {stage.index}
                          </span>
                        </div>
                      </div>

                      {/* Stage Heading */}
                      <h3 className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-text-primary transition-colors duration-200 group-hover:text-accent-text sm:text-[15px]">
                        {stage.title}
                      </h3>

                      {/* Stage Description */}
                      <p className="mt-2.5 text-sm leading-[1.68] text-text-secondary">
                        {stage.description}
                      </p>
                    </div>

                    {/* Key Activities Checklist */}
                    <div className="mt-5 border-t border-border-subtle pt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                        Key Activities
                      </p>
                      <ul
                        aria-label={`${stage.title} key activities`}
                        className="mt-2.5 space-y-2"
                      >
                        {stage.activities.map((activity) => (
                          <li
                            key={activity}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary sm:text-[13px]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary/85"
                            />
                            <span className="break-words">{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </motion.li>
              )
            })}
          </ol>
        </div>

        {/* Grounded Practice Note */}
        <p className="mt-8 text-xs leading-relaxed text-text-muted">
          Applied as an engineering discipline across independent workflow
          builds and system prototypes, without claiming every stage has been
          performed for paying clients.
        </p>
      </div>
    </section>
  )
}

export default Approach
