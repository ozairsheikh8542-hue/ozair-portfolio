import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectDetails } from '../components/projects/ProjectDetails'
import { FEATURED_PROJECTS } from '../data/projects'
import type { ProjectCaseStudyData } from '../types/project'

export function Projects() {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudyData | null>(null)
  const [focusTarget, setFocusTarget] = useState<'top' | 'architecture'>('top')
  const triggerElementRef = useRef<HTMLElement | null>(null)
  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  const handleOpenCaseStudy = (
    project: ProjectCaseStudyData,
    target: 'top' | 'architecture' = 'top',
    triggerEl?: HTMLElement | null,
  ) => {
    triggerElementRef.current = triggerEl ?? null
    setFocusTarget(target)
    setSelectedProject(project)
  }

  const handleCloseCaseStudy = () => {
    setSelectedProject(null)
    window.requestAnimationFrame(() => {
      triggerElementRef.current?.focus()
    })
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-16 overflow-x-clip border-t border-border-subtle bg-bg-primary py-20 sm:scroll-mt-[4.5rem] sm:py-24 lg:py-28"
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
              SELECTED PROJECTS
            </span>
          </div>

          <h2
            id="projects-heading"
            className="font-display text-[1.875rem] font-semibold leading-[1.14] tracking-[-0.025em] text-text-primary sm:text-[2.35rem] lg:text-[2.65rem]"
          >
            Engineering Solutions. Built Through Practical Work.
          </h2>

          <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.7] text-text-secondary sm:text-[17px]">
            A selection of AI automation and intelligent business systems
            designed to solve practical operational challenges.
          </p>
        </motion.div>

        {/* Three-Column Featured Projects Presentation */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              cardSpanClass={
                index === 2 ? 'md:col-span-2 lg:col-span-1' : undefined
              }
              onOpenCaseStudy={handleOpenCaseStudy}
            />
          ))}
        </div>
      </div>

      {/* Accessible Project Case Study Dialog */}
      <ProjectDetails
        project={selectedProject}
        initialFocusTarget={focusTarget}
        onClose={handleCloseCaseStudy}
      />
    </section>
  )
}

export default Projects
