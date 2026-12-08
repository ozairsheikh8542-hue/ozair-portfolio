import { type ComponentType, useRef, useState } from 'react'
import {
  ArrowUpRight,
  AudioLines,
  Bot,
  CheckCircle2,
  ChevronDown,
  Database,
  Webhook,
  Workflow,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ProjectDetails } from '../components/projects/ProjectDetails'
import { FEATURED_PROJECTS } from '../data/projects'
import type { ProjectCaseStudyData } from '../types/project'

interface ServiceOffering {
  id: string
  index: string
  title: string
  description: string
  deliverables: readonly string[]
  technologies: readonly string[]
  relatedProjectId: ProjectCaseStudyData['id']
  relatedProjectNote: string
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  gridSpanClass: string
}

const SERVICE_OFFERINGS: readonly ServiceOffering[] = [
  {
    id: 'business-process-automation',
    index: '01',
    title: 'BUSINESS PROCESS AUTOMATION',
    description:
      'Automating repetitive business operations and connecting applications through structured, reliable workflows.',
    deliverables: [
      'Automated business workflows',
      'Application-to-application integrations',
      'Data synchronization',
      'Conditional workflow automation',
      'Error handling and validation',
    ],
    technologies: ['n8n', 'Make.com', 'Webhooks', 'REST APIs'],
    relatedProjectId: 'prime-nest-realty',
    relatedProjectNote:
      'Demonstrated in Prime Nest Realty via multi-branch conditional routing, normalization gates, and Code-node payload validation.',
    icon: Workflow,
    gridSpanClass: 'md:col-span-1 lg:col-span-2',
  },
  {
    id: 'ai-agents-virtual-assistants',
    index: '02',
    title: 'AI AGENTS & VIRTUAL ASSISTANTS',
    description:
      'Building AI-powered assistants that understand requests, retrieve relevant information and perform connected business tasks.',
    deliverables: [
      'AI-powered conversational assistants',
      'Knowledge-base question answering',
      'Business process assistance',
      'Tool-connected AI agents',
      'RAG-based information retrieval',
    ],
    technologies: ['OpenAI API', 'n8n', 'RAG', 'Pinecone'],
    relatedProjectId: 'hospital-ai-receptionist',
    relatedProjectNote:
      'Grounded in MCP tool-connected conversational flows built with OpenAI and n8n, with Pinecone vector RAG planned for document FAQs.',
    icon: Bot,
    gridSpanClass: 'md:col-span-1 lg:col-span-2',
  },
  {
    id: 'ai-receptionist-voice-agents',
    index: '03',
    title: 'AI RECEPTIONIST & VOICE AGENTS',
    description:
      'Developing conversational voice assistants that help businesses respond to enquiries and support appointment-related workflows.',
    deliverables: [
      'AI receptionist prototypes and integrations',
      'Voice-based customer interaction',
      'Appointment-request workflows',
      'Information retrieval',
      'Human handoff workflows',
    ],
    technologies: ['Vapi', 'OpenAI API', 'n8n', 'Google Calendar'],
    relatedProjectId: 'hospital-ai-receptionist',
    relatedProjectNote:
      'Tested end-to-end in the Hospital AI Receptionist prototype across registration, booking, rescheduling, and assistant handoff.',
    icon: AudioLines,
    gridSpanClass: 'md:col-span-1 lg:col-span-2',
  },
  {
    id: 'crm-lead-management',
    index: '04',
    title: 'CRM & LEAD MANAGEMENT AUTOMATION',
    description:
      'Organizing incoming leads and connecting CRM processes with automated qualification, updates and follow-up workflows.',
    deliverables: [
      'Lead capture and routing',
      'Lead qualification workflows',
      'CRM field updates',
      'Lead categorization',
      'Follow-up automation',
      'Cold lead re-engagement workflows',
    ],
    technologies: ['GoHighLevel', 'n8n', 'Webhooks', 'Google Sheets'],
    relatedProjectId: 'prime-nest-realty',
    relatedProjectNote:
      'Applied in the Prime Nest Realty workflow for duplicate-safe intake, Hot/Warm/Cold classification, and GoHighLevel pipeline visibility.',
    icon: Database,
    gridSpanClass: 'md:col-span-1 lg:col-span-3',
  },
  {
    id: 'api-system-integrations',
    index: '05',
    title: 'API & BUSINESS SYSTEM INTEGRATIONS',
    description:
      'Connecting business applications and synchronizing information through structured integrations.',
    deliverables: [
      'REST API integrations',
      'Webhook-based communication',
      'Application data synchronization',
      'Google Sheets integrations',
      'Google Calendar integrations',
      'Data validation and error handling',
    ],
    technologies: [
      'REST APIs',
      'Webhooks',
      'n8n',
      'Google Sheets',
      'Google Calendar',
    ],
    relatedProjectId: 'hospital-ai-receptionist',
    relatedProjectNote:
      'Validated across two-way Google Sheets CRM sync, stored Google Calendar event IDs, and HTTP API requests in built prototypes.',
    icon: Webhook,
    gridSpanClass: 'md:col-span-2 lg:col-span-3',
  },
]

export function Services() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [expandedServiceIds, setExpandedServiceIds] = useState<
    Record<string, boolean>
  >({})
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudyData | null>(null)
  const modalTriggerRef = useRef<HTMLElement | null>(null)
  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  const toggleServiceDetails = (serviceId: string) => {
    setExpandedServiceIds((prev) => ({
      ...prev,
      [serviceId]: !prev[serviceId],
    }))
  }

  const openRelatedCaseStudy = (
    projectId: ProjectCaseStudyData['id'],
    triggerEl: HTMLElement | null,
  ) => {
    const project = FEATURED_PROJECTS.find((item) => item.id === projectId)
    if (!project) return
    modalTriggerRef.current = triggerEl
    setSelectedProject(project)
  }

  const handleCloseCaseStudy = () => {
    setSelectedProject(null)
    window.requestAnimationFrame(() => {
      modalTriggerRef.current?.focus()
    })
  }

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-border-subtle bg-bg-secondary/45 py-20 sm:scroll-mt-[4.5rem] sm:py-24 lg:py-28"
    >
      <div className="container-shell">
        {/* Section Heading */}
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
              WHAT I CAN BUILD
            </span>
          </div>

          <h2
            id="services-heading"
            className="font-display text-[1.875rem] font-semibold leading-[1.14] tracking-[-0.025em] text-text-primary sm:text-[2.35rem] lg:text-[2.65rem]"
          >
            Practical AI Solutions for Real Business Needs.
          </h2>

          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-text-secondary sm:text-[17px]">
            I help businesses simplify operations by connecting intelligent
            automation, AI-powered assistants and business applications into
            practical systems.
          </p>
        </motion.div>

        {/* Five Service Offerings Grid */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {SERVICE_OFFERINGS.map((service, index) => {
            const Icon = service.icon
            const isExpanded = Boolean(expandedServiceIds[service.id])
            const panelId = `service-details-${service.id}`
            const matchedProject = FEATURED_PROJECTS.find(
              (item) => item.id === service.relatedProjectId,
            )

            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.44,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: enterEase,
                }}
                className={`group flex h-full min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/45 hover:shadow-[var(--glow-accent)] sm:p-6 ${service.gridSpanClass}`}
              >
                <div>
                  {/* Top Bar: Icon & Subtle Index */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent-text transition-colors duration-200 group-hover:border-accent-primary/40">
                      <Icon className="h-5 w-5" aria-hidden={true} />
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-semibold tracking-[0.08em] text-accent-text"
                    >
                      {service.index}
                    </span>
                  </div>

                  {/* Category Title */}
                  <h3 className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-text-primary transition-colors duration-200 group-hover:text-accent-text sm:text-[15px]">
                    {service.title}
                  </h3>

                  {/* Concise Description */}
                  <p className="mt-2.5 text-sm leading-[1.68] text-text-secondary">
                    {service.description}
                  </p>

                  {/* Potential Deliverables */}
                  <div className="mt-5 border-t border-border-subtle pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
                      Potential Deliverables
                    </p>
                    <ul
                      aria-label={`${service.title} potential deliverables`}
                      className="mt-2.5 space-y-2"
                    >
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-[13px]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                            aria-hidden="true"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer: Technologies + Expandable Prototype Alignment */}
                <div className="mt-6 border-t border-border-subtle pt-4">
                  <ul
                    aria-label={`${service.title} relevant technologies`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {service.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="inline-flex items-center rounded-md border border-border-subtle bg-bg-elevated/85 px-2.5 py-1 text-[11px] font-medium text-text-primary transition-colors duration-200 group-hover:border-border-strong sm:text-xs"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleServiceDetails(service.id)}
                      aria-expanded={isExpanded}
                      aria-controls={panelId}
                      className="inline-flex w-full cursor-pointer items-center justify-between rounded-lg border border-border-subtle bg-bg-elevated/60 px-3 py-2 text-left text-xs font-medium text-text-primary transition-colors duration-150 hover:border-accent-primary/45 hover:text-accent-text"
                    >
                      <span>
                        {isExpanded
                          ? 'Hide Related Project Context'
                          : 'Learn More · Applied Work'}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-accent-text transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 1, height: 'auto' }
                          }
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: shouldReduceMotion ? 0 : 0.22,
                            ease: enterEase,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2.5 rounded-lg border border-border-subtle bg-bg-primary/65 p-3.5">
                            <p className="text-xs leading-relaxed text-text-secondary">
                              {service.relatedProjectNote}
                            </p>

                            {matchedProject && (
                              <button
                                type="button"
                                onClick={(event) =>
                                  openRelatedCaseStudy(
                                    matchedProject.id,
                                    event.currentTarget,
                                  )
                                }
                                className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-accent-text transition-colors hover:text-accent-primary"
                              >
                                <span>
                                  Inspect {matchedProject.name} Case Study
                                </span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Grounded Scope Note */}
        <p className="mt-8 text-xs leading-relaxed text-text-muted">
          These focus areas reflect capabilities developed through independent
          builds and system prototypes, presented without unverified client
          claims or inflated metrics.
        </p>
      </div>

      {/* Reused Case Study Dialog for Deep Inspection */}
      <ProjectDetails
        project={selectedProject}
        initialFocusTarget="top"
        onClose={handleCloseCaseStudy}
      />
    </section>
  )
}

export default Services
