import { ArrowDown, ArrowRight, GitBranch, Layers } from 'lucide-react'
import type {
  ImplementationStatus,
  ProjectArchitectureSpec,
} from '../../types/project'

interface ProjectArchitectureProps {
  architecture: ProjectArchitectureSpec
}

const STATUS_BADGE_MAP: Record<
  ImplementationStatus,
  { label: string; className: string }
> = {
  implemented: {
    label: 'Verified Active',
    className:
      'border-accent-primary/40 bg-accent-primary/12 text-accent-text',
  },
  prototype: {
    label: 'Prototype Node',
    className: 'border-border-strong bg-bg-elevated text-text-primary',
  },
  planned: {
    label: 'Planned Extension',
    className:
      'border-dashed border-border-strong bg-bg-primary/60 text-text-muted',
  },
}

export function ProjectArchitecture({
  architecture,
}: ProjectArchitectureProps) {
  return (
    <div className="space-y-6">
      <p className="text-sm leading-[1.68] text-text-secondary">
        {architecture.summary}
      </p>

      {/* Primary Node Pipeline */}
      <div className="rounded-xl border border-border-subtle bg-bg-primary/55 p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-accent-text" aria-hidden="true" />
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-text-primary">
              {architecture.primaryFlowLabel}
            </span>
          </div>
          <span className="text-[11px] font-medium text-text-muted">
            End-to-End Component Topology
          </span>
        </div>

        <ol className="flex flex-col gap-3">
          {architecture.nodes.map((node, index) => {
            const badge = STATUS_BADGE_MAP[node.status]
            const isLast = index === architecture.nodes.length - 1

            return (
              <li key={node.id} className="flex flex-col">
                <div className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-bg-card p-3.5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-accent-text">
                        0{index + 1}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-text-muted">
                        {node.layer}
                      </span>
                    </div>
                    <p className="mt-1 font-display text-sm font-semibold text-text-primary sm:text-[15px]">
                      {node.title}
                    </p>
                    <p className="mt-0.5 break-words text-xs leading-relaxed text-text-secondary sm:text-[13px]">
                      {node.subtitle}
                    </p>
                  </div>

                  <span
                    className={`inline-flex w-fit shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </div>

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center py-1 text-accent-text/75"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </div>

      {/* Explicit Labeled Connections */}
      <div className="rounded-xl border border-border-subtle bg-bg-card p-4 sm:p-5">
        <div className="mb-3.5 flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-accent-text" aria-hidden="true" />
          <h5 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-text-primary">
            Verified Data &amp; Control Flows
          </h5>
        </div>

        <ul className="space-y-2.5">
          {architecture.connections.map((conn) => {
            const badge = STATUS_BADGE_MAP[conn.status]

            return (
              <li
                key={`${conn.fromLabel}-${conn.toLabel}`}
                className="flex flex-col gap-2 rounded-lg border border-border-subtle bg-bg-elevated/60 p-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 font-medium text-text-primary">
                    <span>{conn.fromLabel}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    <span>{conn.toLabel}</span>
                  </div>
                  <p className="break-words text-text-secondary">
                    {conn.protocolOrAction}
                  </p>
                </div>

                <span
                  className={`inline-flex w-fit shrink-0 items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${badge.className}`}
                >
                  {badge.label}
                </span>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Planned / Unconnected Extensions */}
      {architecture.plannedExtensions.length > 0 && (
        <div className="rounded-xl border border-dashed border-border-strong bg-bg-primary/40 p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h5 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
              Planned Architecture Extensions (Not Connected in Current Demo)
            </h5>
            <span className="rounded-full border border-dashed border-border-strong px-2.5 py-0.5 text-[11px] font-medium text-text-muted">
              Roadmap
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {architecture.plannedExtensions.map((ext) => (
              <div
                key={ext.title}
                className="rounded-lg border border-dashed border-border-subtle bg-bg-card/65 p-3.5"
              >
                <p className="font-display text-xs font-semibold text-text-primary">
                  {ext.title}
                </p>
                <p className="mt-1 font-mono text-[11px] text-accent-text">
                  {ext.connectionLabel}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                  {ext.rationale}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectArchitecture
