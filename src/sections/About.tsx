import { motion, useReducedMotion } from 'motion/react'

interface EngineeringPrinciple {
  index: string
  title: string
  description: string
}

const ENGINEERING_PRINCIPLES: readonly EngineeringPrinciple[] = [
  {
    index: '01',
    title: 'SYSTEM THINKING',
    description:
      'Understanding business processes and designing connected systems.',
  },
  {
    index: '02',
    title: 'AUTOMATION FIRST',
    description:
      'Identifying repetitive tasks and building practical automated workflows.',
  },
  {
    index: '03',
    title: 'RELIABILITY',
    description:
      'Focusing on integrations, validation, error handling and structured execution.',
  },
]

export function About() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-border-subtle bg-bg-primary py-20 sm:scroll-mt-[4.5rem] sm:py-24 lg:py-28"
    >
      <div className="container-shell">
        <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Narrative & Engineering Focus */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.48, ease: enterEase }}
            className="min-w-0 lg:col-span-7"
          >
            {/* Section Label */}
            <div className="mb-4 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 bg-accent-primary"
              />
              <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
                ABOUT ME
              </span>
            </div>

            {/* Section Heading */}
            <h2
              id="about-heading"
              className="font-display text-[1.875rem] font-semibold leading-[1.14] tracking-[-0.025em] text-text-primary sm:text-[2.35rem] lg:text-[2.65rem]"
            >
              More Than Automation. I Build Intelligent Systems.
            </h2>

            {/* Two Concise Paragraphs */}
            <div className="mt-6 space-y-5 text-[15px] leading-[1.75] text-text-secondary sm:text-[17px]">
              <p className="max-w-[60ch]">
                I am an AI Automation Specialist based in New Delhi, focused on
                designing intelligent systems that help businesses simplify
                operations, respond faster to inquiries, and reduce repetitive
                manual work.
              </p>
              <p className="max-w-[60ch]">
                My work revolves around building AI-powered workflows,
                intelligent agents, and connected CRM and API integrations—with
                practical focus on real estate and healthcare operations such as
                lead qualification, appointment scheduling, and customer
                communication. I approach engineering with a commitment to
                reliability, structured data handling, error recovery, and
                continuous improvement.
              </p>
            </div>

            {/* Grounded Engineering Context */}
            <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-2 sm:gap-6">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                  Applied Domains
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  Real Estate &amp; Healthcare Operations
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                  Engineering Priorities
                </dt>
                <dd className="mt-1 text-sm font-medium text-text-primary">
                  API Reliability, Error Handling &amp; Clean Data Flow
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Column: Three Structured Principle Cards */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            {ENGINEERING_PRINCIPLES.map((principle, index) => (
              <motion.article
                key={principle.index}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.44,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: enterEase,
                }}
                className="group relative rounded-xl border border-border-subtle bg-bg-card p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/45 hover:shadow-[var(--glow-accent)]"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-text-primary transition-colors duration-200 group-hover:text-accent-text">
                    {principle.title}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs font-semibold tracking-[0.08em] text-accent-text"
                  >
                    {principle.index}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-[1.68] text-text-secondary sm:text-[15px]">
                  {principle.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
