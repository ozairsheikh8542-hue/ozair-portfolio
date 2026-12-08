import { useEffect, useRef, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  ShieldAlert,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type {
  ImplementationStatus,
  ProjectCaseStudyData,
} from '../../types/project'
import { ProjectArchitecture } from './ProjectArchitecture'

interface ProjectDetailsProps {
  project: ProjectCaseStudyData | null
  initialFocusTarget: 'top' | 'architecture'
  onClose: () => void
}

const FEATURE_STATUS_STYLE: Record<
  ImplementationStatus,
  { label: string; badgeClass: string }
> = {
  implemented: {
    label: 'Working Feature',
    badgeClass:
      'border-accent-primary/40 bg-accent-primary/12 text-accent-text',
  },
  prototype: {
    label: 'Prototype / Wired',
    badgeClass: 'border-border-strong bg-bg-elevated text-text-primary',
  },
  planned: {
    label: 'Planned Extension',
    badgeClass:
      'border-dashed border-border-strong bg-bg-primary/65 text-text-muted',
  },
}

interface InnerDetailsProps {
  project: ProjectCaseStudyData
  initialFocusTarget: 'top' | 'architecture'
  onClose: () => void
  shouldReduceMotion: boolean
}

function ProjectDetailsModalContent({
  project,
  initialFocusTarget,
  onClose,
  shouldReduceMotion,
}: InnerDetailsProps) {
  const [selectedScreenshotIndex, setSelectedScreenshotIndex] = useState(0)
  const [activeChapterId, setActiveChapterId] = useState<string>(
    project.media.type === 'video' ? (project.media.chapters[0]?.id ?? '') : '',
  )

  const dialogRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const overviewRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const architectureRef = useRef<HTMLDivElement>(null)
  const validationRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const scrollTimer = window.setTimeout(() => {
      if (initialFocusTarget === 'architecture' && architectureRef.current) {
        architectureRef.current.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      } else {
        closeButtonRef.current?.focus()
      }
    }, 60)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), video, [tabindex]:not([tabindex="-1"])',
        )
        if (focusable.length === 0) return

        const firstEl = focusable[0]
        const lastEl = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault()
          lastEl.focus()
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault()
          firstEl.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(scrollTimer)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [initialFocusTarget, onClose, shouldReduceMotion])

  const scrollToBlock = (target: HTMLElement | null) => {
    if (!target) return
    target.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const seekChapter = (seconds: number, chapterId: string) => {
    setActiveChapterId(chapterId)
    const videoEl = videoRef.current
    if (!videoEl) return
    videoEl.currentTime = seconds
    void videoEl.play().catch(() => {
      // Allow pausing/scrubbing cleanly even if autoplay is restricted.
    })
  }

  const handleVideoTimeUpdate = () => {
    if (project.media.type !== 'video' || !videoRef.current) return
    const currentSeconds = videoRef.current.currentTime
    const chapters = project.media.chapters
    let matchedId = chapters[0]?.id ?? ''
    for (const chapter of chapters) {
      if (currentSeconds >= chapter.seconds) {
        matchedId = chapter.id
      }
    }
    if (matchedId && matchedId !== activeChapterId) {
      setActiveChapterId(matchedId)
    }
  }

  const selectedScreenshot =
    project.media.type === 'gallery'
      ? project.media.items[selectedScreenshotIndex]
      : null

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2 backdrop-blur-sm sm:p-5 lg:p-8"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-dialog-title"
        initial={
          shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
        }
        animate={{ opacity: 1, y: 0 }}
        exit={
          shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }
        }
        transition={{
          duration: shouldReduceMotion ? 0 : 0.24,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-border-strong bg-bg-card shadow-2xl"
      >
        {/* Sticky Modal Top Header */}
        <header className="shrink-0 border-b border-border-subtle bg-bg-elevated/95 px-4 py-4 backdrop-blur-md sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-[11px] font-semibold uppercase tracking-[0.15em] text-accent-text">
                  {project.category}
                </span>
                <span className="rounded-full border border-border-subtle bg-bg-primary/80 px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
                  {project.buildStatusLabel}
                </span>
              </div>

              <h3
                id="case-study-dialog-title"
                className="mt-1.5 font-display text-lg font-semibold leading-tight text-text-primary sm:text-2xl"
              >
                {project.name}
              </h3>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.name} case study`}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-accent-primary/60 hover:text-accent-text"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Quick Jump Pills */}
          <nav
            aria-label="Case study sections"
            className="mt-3.5 flex flex-wrap gap-1.5"
          >
            {[
              { label: 'Overview & Solution', target: overviewRef },
              {
                label:
                  project.media.type === 'video'
                    ? 'Video Walkthrough'
                    : 'Screenshots',
                target: mediaRef,
              },
              { label: 'Architecture & Flow', target: architectureRef },
              { label: 'Testing & Roadmap', target: validationRef },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToBlock(item.target.current)}
                className="cursor-pointer rounded-full border border-border-subtle bg-bg-card px-3 py-1 text-[11px] font-medium text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-accent-text sm:text-xs"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </header>

        {/* Scrollable Case Study Content */}
        <div
          ref={scrollContainerRef}
          className="flex-1 space-y-8 overflow-y-auto px-4 py-6 sm:px-6 sm:py-7"
        >
          {/* Independent Prototype Scope Notice */}
          <div className="flex items-start gap-3 rounded-xl border border-accent-primary/35 bg-accent-primary/8 p-4">
            <ShieldAlert
              className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-text"
              aria-hidden="true"
            />
            <p className="text-xs leading-relaxed text-text-primary sm:text-[13px]">
              <strong className="font-semibold">
                Independent Development Scope:
              </strong>{' '}
              {project.buildDisclaimer}
            </p>
          </div>

          {/* 1, 2, 3: Overview, Business Problem & Project Objective */}
          <div ref={overviewRef} className="scroll-mt-4 space-y-6">
            <section className="space-y-2.5">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-text">
                01. Project Overview
              </h4>
              <p className="text-sm leading-[1.75] text-text-secondary sm:text-[15px]">
                {project.overview}
              </p>
            </section>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <section className="rounded-xl border border-border-subtle bg-bg-elevated/55 p-4 sm:p-5">
                <h4 className="font-display text-xs font-semibold uppercase tracking-[0.13em] text-accent-text">
                  02. Business Problem
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-text-secondary">
                  {project.businessProblem}
                </p>
              </section>

              <section className="rounded-xl border border-border-subtle bg-bg-elevated/55 p-4 sm:p-5">
                <h4 className="font-display text-xs font-semibold uppercase tracking-[0.13em] text-accent-text">
                  03. Project Objective
                </h4>
                <p className="mt-2 text-sm leading-[1.7] text-text-secondary">
                  {project.projectObjective}
                </p>
              </section>
            </div>
          </div>

          {/* Interactive Media Showcase */}
          <div
            ref={mediaRef}
            className="scroll-mt-4 rounded-xl border border-border-subtle bg-bg-elevated/45 p-4 sm:p-5"
          >
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-text-primary">
                {project.media.type === 'video'
                  ? 'Recorded System Video Walkthrough'
                  : 'Verified System Screenshots'}
              </h4>
              <span className="text-xs text-text-muted">
                {project.media.type === 'video'
                  ? `${project.media.chapters.length} Timestamped Chapters`
                  : `${project.media.items.length} Screens`}
              </span>
            </div>

            <p className="mb-4 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
              {project.media.caption}
            </p>

            {project.media.type === 'video' ? (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-xl border border-border-strong/70 bg-black shadow-sm">
                    <video
                      ref={videoRef}
                      src={project.media.src}
                      controls
                      playsInline
                      preload="metadata"
                      onTimeUpdate={handleVideoTimeUpdate}
                      aria-label={`${project.name} full case study video`}
                      className="aspect-video w-full bg-black object-contain"
                    />
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <ul
                    aria-label="Video walkthrough chapters"
                    className="max-h-72 space-y-2 overflow-y-auto pr-1"
                  >
                    {project.media.chapters.map((chapter) => {
                      const isCurrent = activeChapterId === chapter.id
                      return (
                        <li key={chapter.id}>
                          <button
                            type="button"
                            onClick={() =>
                              seekChapter(chapter.seconds, chapter.id)
                            }
                            className={`w-full cursor-pointer rounded-lg border p-2.5 text-left transition-colors ${
                              isCurrent
                                ? 'border-accent-primary/55 bg-accent-primary/12'
                                : 'border-border-subtle bg-bg-card hover:border-border-strong'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <Play
                                className="h-3 w-3 shrink-0 text-accent-text"
                                aria-hidden="true"
                              />
                              <span className="font-mono text-[11px] font-semibold text-accent-text">
                                {chapter.timestampLabel}
                              </span>
                              <span className="text-xs font-semibold text-text-primary">
                                {chapter.title}
                              </span>
                            </div>
                            <p className="mt-1 pl-5 text-[11px] leading-relaxed text-text-secondary">
                              {chapter.summary}
                            </p>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </div>
            ) : (
              selectedScreenshot && (
                <div className="space-y-4">
                  <div
                    className={`grid grid-cols-1 gap-2 ${
                      project.media.items.length > 3
                        ? 'sm:grid-cols-2 lg:grid-cols-3'
                        : 'sm:grid-cols-3'
                    }`}
                  >
                    {project.media.items.map((shot, idx) => {
                      const isActive = idx === selectedScreenshotIndex
                      return (
                        <button
                          key={shot.id}
                          type="button"
                          onClick={() => setSelectedScreenshotIndex(idx)}
                          className={`cursor-pointer rounded-lg border p-2.5 text-left transition-colors ${
                            isActive
                              ? 'border-accent-primary/55 bg-accent-primary/12 text-text-primary'
                              : 'border-border-subtle bg-bg-card text-text-secondary hover:border-border-strong'
                          }`}
                        >
                          <p className="font-mono text-[10px] font-semibold text-accent-text">
                            {shot.stageLabel}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-text-primary">
                            {shot.title}
                          </p>
                        </button>
                      )
                    })}
                  </div>

                  <figure className="overflow-hidden rounded-xl border border-border-strong/70 bg-bg-primary">
                    <img
                      src={selectedScreenshot.src}
                      alt={selectedScreenshot.alt}
                      className="w-full object-contain"
                    />
                    <figcaption className="border-t border-border-subtle bg-bg-card px-4 py-3 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                      <strong className="font-semibold text-text-primary">
                        {selectedScreenshot.title}:
                      </strong>{' '}
                      {selectedScreenshot.caption}
                    </figcaption>
                  </figure>
                </div>
              )
            )}
          </div>

          {/* 4: Proposed and Implemented Solution */}
          <section className="space-y-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-text">
              04. Proposed &amp; Implemented Solution
            </h4>
            <p className="text-sm leading-[1.75] text-text-secondary sm:text-[15px]">
              {project.proposedAndImplementedSolution}
            </p>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {project.featureBreakdown.map((feature) => {
                const statusMeta = FEATURE_STATUS_STYLE[feature.status]
                return (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-border-subtle bg-bg-elevated/45 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusMeta.badgeClass}`}
                      >
                        {statusMeta.label}
                      </span>
                    </div>
                    <h5 className="mt-2.5 font-display text-sm font-semibold text-text-primary">
                      {feature.title}
                    </h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                      {feature.detail}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* 5: Technical Architecture */}
          <section ref={architectureRef} className="scroll-mt-4 space-y-4">
            <div className="flex items-center gap-2">
              <Layers
                className="h-4 w-4 text-accent-text"
                aria-hidden="true"
              />
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-text">
                05. Technical Architecture
              </h4>
            </div>
            <ProjectArchitecture architecture={project.architecture} />
          </section>

          {/* 6: Workflow Explanation */}
          <section className="space-y-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-text">
              06. Workflow Explanation
            </h4>
            <ol className="space-y-3">
              {project.workflowExplanation.map((step) => (
                <li
                  key={step.stepNumber}
                  className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-bg-elevated/45 p-4"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent-primary/40 bg-accent-primary/12 font-mono text-xs font-semibold text-accent-text">
                    {step.stepNumber}
                  </span>
                  <div className="min-w-0">
                    <h5 className="font-display text-sm font-semibold text-text-primary">
                      {step.title}
                    </h5>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 7: Technologies Used */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Wrench
                className="h-4 w-4 text-accent-text"
                aria-hidden="true"
              />
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-text">
                07. Technologies Used
              </h4>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.technologiesUsed.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-border-subtle bg-bg-elevated/45 p-3.5"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-accent-text">
                    {tech.category}
                  </span>
                  <p className="mt-0.5 font-display text-sm font-semibold text-text-primary">
                    {tech.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    {tech.role}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 8, 9, 10: Testing, Technical Challenges, Future Improvements & Scope Boundaries */}
          <div ref={validationRef} className="scroll-mt-4 space-y-6">
            <section className="rounded-xl border border-border-subtle bg-bg-elevated/45 p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 text-accent-text"
                  aria-hidden="true"
                />
                <h4 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-text">
                  08. Testing &amp; Validation
                </h4>
              </div>
              <ul className="mt-3 space-y-2">
                {project.testingAndValidation.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-text-secondary sm:text-[13px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <section className="rounded-xl border border-border-subtle bg-bg-elevated/45 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    className="h-4 w-4 text-accent-text"
                    aria-hidden="true"
                  />
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.13em] text-accent-text">
                    09. Technical Challenges
                  </h4>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.technicalChallenges.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-[13px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-border-subtle bg-bg-elevated/45 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <Sparkles
                    className="h-4 w-4 text-accent-text"
                    aria-hidden="true"
                  />
                  <h4 className="font-display text-xs font-semibold uppercase tracking-[0.13em] text-accent-text">
                    10. Future Improvements
                  </h4>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {project.futureImprovements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-[13px]"
                    >
                      <Clock
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Verification Boundaries / Omitted Claims */}
            <section className="rounded-xl border border-dashed border-border-strong bg-bg-primary/45 p-4 sm:p-5">
              <h4 className="font-display text-xs font-semibold uppercase tracking-[0.13em] text-text-muted">
                Verification Boundaries &amp; Features Not Claimed
              </h4>
              <ul className="mt-2.5 space-y-1.5">
                {project.omittedOrUnverifiedNotes.map((note) => (
                  <li
                    key={note}
                    className="text-xs leading-relaxed text-text-secondary"
                  >
                    • {note}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ProjectDetails({
  project,
  initialFocusTarget,
  onClose,
}: ProjectDetailsProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())

  return (
    <AnimatePresence>
      {project && (
        <ProjectDetailsModalContent
          key={project.id}
          project={project}
          initialFocusTarget={initialFocusTarget}
          onClose={onClose}
          shouldReduceMotion={shouldReduceMotion}
        />
      )}
    </AnimatePresence>
  )
}

export default ProjectDetails
