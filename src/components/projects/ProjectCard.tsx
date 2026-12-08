import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Images,
  Play,
  Video,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { ProjectCaseStudyData } from '../../types/project'

interface ProjectCardProps {
  project: ProjectCaseStudyData
  index: number
  cardSpanClass?: string
  onOpenCaseStudy: (
    project: ProjectCaseStudyData,
    focusTarget?: 'top' | 'architecture',
    triggerEl?: HTMLElement | null,
  ) => void
}

export function ProjectCard({
  project,
  index,
  cardSpanClass = '',
  onOpenCaseStudy,
}: ProjectCardProps) {
  const shouldReduceMotion = Boolean(useReducedMotion())
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const [activeChapterId, setActiveChapterId] = useState<string>(
    project.media.type === 'video' ? (project.media.chapters[0]?.id ?? '') : '',
  )
  const videoRef = useRef<HTMLVideoElement>(null)
  const enterEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

  const jumpToVideoChapter = (seconds: number, chapterId: string) => {
    setActiveChapterId(chapterId)
    const videoEl = videoRef.current
    if (!videoEl) return
    videoEl.currentTime = seconds
    void videoEl.play().catch(() => {
      // Ignore autoplay blocks; user still sees the frame seek cleanly.
    })
  }

  const handleGalleryStep = (direction: -1 | 1, total: number) => {
    setActiveSlideIndex((prev) => (prev + direction + total) % total)
  }

  const currentScreenshot =
    project.media.type === 'gallery'
      ? project.media.items[activeSlideIndex]
      : null

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.46,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: enterEase,
      }}
      className={`group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-bg-card shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/45 hover:shadow-[var(--glow-accent)] ${cardSpanClass}`}
    >
      <div>
        {/* Structured Media Preview Header */}
        <div className="border-b border-border-subtle bg-bg-elevated/75 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-text-secondary">
              {project.media.type === 'video' ? (
                <Video className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              ) : (
                <Images className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              )}
              <span>
                {project.media.type === 'video'
                  ? project.media.aspectLabel
                  : `${project.media.items.length} Verified Screenshots`}
              </span>
            </div>

            <span className="inline-flex items-center rounded-full border border-border-subtle bg-bg-primary/80 px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
              {project.buildStatusLabel}
            </span>
          </div>

          {/* Media Surface: Video Walkthrough or Screenshot Gallery */}
          {project.media.type === 'video' ? (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-xl border border-border-strong/70 bg-black/90 shadow-sm">
                <video
                  ref={videoRef}
                  src={project.media.src}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={`${project.name} recorded video demonstration`}
                  className="aspect-video w-full bg-black object-contain"
                />
              </div>

              {/* Quick Structured Video Chapter Selector */}
              <div
                aria-label="Jump to video demonstration chapter"
                className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
              >
                {project.media.chapters.slice(0, 4).map((chapter) => {
                  const isActive = activeChapterId === chapter.id
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() =>
                        jumpToVideoChapter(chapter.seconds, chapter.id)
                      }
                      className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition-colors duration-150 ${
                        isActive
                          ? 'border-accent-primary/50 bg-accent-primary/12 text-text-primary'
                          : 'border-border-subtle bg-bg-card/85 text-text-secondary hover:border-border-strong hover:text-text-primary'
                      }`}
                    >
                      <Play
                        className="h-3 w-3 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[10px] font-semibold text-accent-text">
                        {chapter.timestampLabel}
                      </span>
                      <span className="truncate font-medium">
                        {chapter.title}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : (
            currentScreenshot && (
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl border border-border-strong/70 bg-bg-primary shadow-sm">
                  <img
                    src={currentScreenshot.src}
                    alt={currentScreenshot.alt}
                    loading="lazy"
                    className="aspect-video w-full object-cover object-top"
                  />

                  <div className="flex items-center justify-between gap-2 border-t border-border-subtle bg-bg-card/95 px-3 py-2 text-[11px]">
                    <span className="truncate font-medium text-text-primary">
                      {currentScreenshot.stageLabel} — {currentScreenshot.title}
                    </span>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleGalleryStep(-1, project.media.type === 'gallery' ? project.media.items.length : 1)
                        }
                        aria-label="Previous project screenshot"
                        className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-bg-elevated text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-accent-text"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2.2rem] text-center font-mono text-[10px] text-text-muted">
                        {activeSlideIndex + 1}/
                        {project.media.type === 'gallery'
                          ? project.media.items.length
                          : 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleGalleryStep(1, project.media.type === 'gallery' ? project.media.items.length : 1)
                        }
                        aria-label="Next project screenshot"
                        className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-border-subtle bg-bg-elevated text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-accent-text"
                      >
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Screenshot Stage Pills */}
                <div
                  role="tablist"
                  aria-label={`Select ${project.name} screenshot view`}
                  className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"
                >
                  {project.media.items.map((shot, idx) => {
                    const isSelected = idx === activeSlideIndex
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveSlideIndex(idx)}
                        className={`cursor-pointer truncate rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-medium transition-colors duration-150 ${
                          isSelected
                            ? 'border-accent-primary/50 bg-accent-primary/12 text-text-primary'
                            : 'border-border-subtle bg-bg-card/85 text-text-secondary hover:border-border-strong hover:text-text-primary'
                        }`}
                      >
                        {shot.stageLabel}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          )}
        </div>

        {/* Project Copy & Verified Capabilities */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-accent-text">
              {project.category}
            </span>
            <span
              aria-hidden="true"
              className="font-mono text-xs font-semibold text-text-muted"
            >
              {project.indexNumber}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug tracking-[-0.02em] text-text-primary transition-colors duration-200 group-hover:text-accent-text sm:text-[1.4rem]">
            {project.name}
          </h3>

          <p className="mt-2.5 text-sm leading-[1.68] text-text-secondary sm:text-[15px]">
            {project.shortDescription}
          </p>

          {/* Verified Capability Highlights */}
          <ul
            aria-label={`${project.name} verified highlights`}
            className="mt-4 space-y-2 border-t border-border-subtle pt-4"
          >
            {project.cardHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary sm:text-[13px]"
              >
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-text"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          {/* Verified Technologies */}
          <ul
            aria-label={`${project.name} verified technologies`}
            className="mt-5 flex flex-wrap gap-1.5"
          >
            {project.cardTechnologies.map((tech) => (
              <li
                key={tech}
                className="inline-flex items-center rounded-md border border-border-subtle bg-bg-elevated/85 px-2.5 py-1 text-[11px] font-medium text-text-primary sm:text-xs"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="border-t border-border-subtle bg-bg-elevated/45 px-5 py-4 sm:px-6">
        <p className="mb-3 text-[11px] leading-relaxed text-text-muted">
          {project.buildDisclaimer}
        </p>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={(event) =>
              onOpenCaseStudy(project, 'top', event.currentTarget)
            }
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-accent-cta px-5 py-2.5 text-xs font-semibold text-accent-primary-ink shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-cta-hover hover:shadow-[var(--glow-accent)] sm:w-auto sm:text-sm"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(event) =>
              onOpenCaseStudy(project, 'architecture', event.currentTarget)
            }
            className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border-strong bg-bg-card px-4 py-2.5 text-xs font-medium text-text-primary transition-colors duration-200 hover:border-accent-primary/60 hover:bg-bg-elevated hover:text-accent-text sm:w-auto sm:text-sm"
          >
            <GitBranch className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
            <span>Architecture Diagram</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
