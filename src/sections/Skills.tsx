import type { ComponentType } from 'react'
import {
  AudioLines,
  BrainCircuit,
  Code2,
  Database,
  Workflow,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

interface SkillItem {
  name: string
  qualifier?: string
}

interface SkillCategory {
  id: string
  title: string
  description: string
  focusIndicator: string
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  gridSpanClass: string
  items: readonly SkillItem[]
}

const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'ai-knowledge',
    title: 'AI & KNOWLEDGE SYSTEMS',
    description:
      'Designing structured prompts, LLM workflows, and retrieval pipelines grounded in business knowledge.',
    focusIndicator: 'Applied in AI Projects',
    icon: BrainCircuit,
    gridSpanClass: 'md:col-span-1 lg:col-span-2',
    items: [
      { name: 'OpenAI API' },
      { name: 'Prompt Engineering' },
      { name: 'Retrieval-Augmented Generation (RAG)' },
      { name: 'Pinecone' },
    ],
  },
  {
    id: 'automation-integrations',
    title: 'AUTOMATION & INTEGRATIONS',
    description:
      'Orchestrating multi-step workflows, event-driven webhooks, and reliable API connections across tools.',
    focusIndicator: 'Core Workflow Stack',
    icon: Workflow,
    gridSpanClass: 'md:col-span-1 lg:col-span-2',
    items: [
      { name: 'n8n' },
      { name: 'Make.com' },
      { name: 'REST APIs' },
      { name: 'Webhooks' },
      { name: 'Model Context Protocol (MCP)' },
    ],
  },
  {
    id: 'voice-conversational',
    title: 'VOICE & CONVERSATIONAL AI',
    description:
      'Building responsive conversational and voice agents for inbound call handling, qualification, and booking.',
    focusIndicator: 'Applied in Agent Systems',
    icon: AudioLines,
    gridSpanClass: 'md:col-span-1 lg:col-span-2',
    items: [
      { name: 'Vapi' },
      { name: 'Voice AI Agents' },
      { name: 'AI Receptionist Systems' },
    ],
  },
  {
    id: 'crm-business',
    title: 'CRM & BUSINESS SYSTEMS',
    description:
      'Connecting lead pipelines, intake forms, calendars, and reporting sheets so operational data stays synced.',
    focusIndicator: 'Connected Business Ops',
    icon: Database,
    gridSpanClass: 'md:col-span-1 lg:col-span-3',
    items: [
      { name: 'GoHighLevel' },
      { name: 'Google Sheets' },
      { name: 'Google Forms' },
      { name: 'Google Calendar' },
    ],
  },
  {
    id: 'programming-development',
    title: 'PROGRAMMING & DEVELOPMENT',
    description:
      'Combining foundational Python scripting with TypeScript and React to build custom interfaces and tooling.',
    focusIndicator: 'Foundational & Web UI',
    icon: Code2,
    gridSpanClass: 'md:col-span-2 lg:col-span-3',
    items: [
      { name: 'Python', qualifier: 'Foundational' },
      { name: 'TypeScript' },
      { name: 'React' },
    ],
  },
]

export function Skills() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-border-subtle bg-bg-secondary/45 py-20 sm:scroll-mt-[4.5rem] sm:py-24 lg:py-28"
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
              TOOLS &amp; TECHNOLOGIES
            </span>
          </div>

          <h2
            id="skills-heading"
            className="font-display text-[1.875rem] font-semibold leading-[1.14] tracking-[-0.025em] text-text-primary sm:text-[2.35rem] lg:text-[2.65rem]"
          >
            The Technologies Behind My Solutions.
          </h2>

          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-text-secondary sm:text-[17px]">
            A practical toolkit for designing AI-powered workflows, intelligent
            agents and connected business systems.
          </p>
        </motion.div>

        {/* Five Category Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon

            return (
              <motion.article
                key={category.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.44,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: enterEase,
                }}
                className={`group flex h-full min-w-0 flex-col justify-between rounded-xl border border-border-subtle bg-bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/45 hover:shadow-[var(--glow-accent)] sm:p-6 ${category.gridSpanClass}`}
              >
                <div>
                  {/* Card Top Bar: Category Icon + Supported Focus Indicator */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-elevated text-accent-text transition-colors duration-200 group-hover:border-accent-primary/40">
                      <Icon className="h-5 w-5" aria-hidden={true} />
                    </div>

                    <span className="inline-flex items-center rounded-full border border-border-subtle bg-bg-primary/65 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-text-muted">
                      {category.focusIndicator}
                    </span>
                  </div>

                  {/* Category Title */}
                  <h3 className="mt-5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-text-primary transition-colors duration-200 group-hover:text-accent-text sm:text-[15px]">
                    {category.title}
                  </h3>

                  {/* Short Description */}
                  <p className="mt-2.5 text-sm leading-[1.68] text-text-secondary">
                    {category.description}
                  </p>
                </div>

                {/* Scannable Technology Badges */}
                <ul
                  aria-label={`${category.title} technologies`}
                  className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5"
                >
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="inline-flex max-w-full items-center gap-1.5 rounded-md border border-border-subtle bg-bg-elevated/85 px-2.5 py-1.5 text-xs font-medium text-text-primary transition-colors duration-200 group-hover:border-border-strong sm:px-3 sm:text-[13px]"
                    >
                      <span className="break-words">{item.name}</span>
                      {item.qualifier && (
                        <span className="border-l border-border-strong pl-1.5 text-[11px] font-medium text-accent-text">
                          {item.qualifier}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
