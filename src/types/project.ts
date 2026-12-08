export type ImplementationStatus = 'implemented' | 'prototype' | 'planned'

export interface VideoChapter {
  id: string
  timestampLabel: string
  seconds: number
  title: string
  summary: string
}

export interface ProjectScreenshot {
  id: string
  src: string
  title: string
  stageLabel: string
  caption: string
  alt: string
}

export type ProjectMedia =
  | {
      type: 'video'
      src: string
      aspectLabel: string
      caption: string
      chapters: readonly VideoChapter[]
    }
  | {
      type: 'gallery'
      caption: string
      items: readonly ProjectScreenshot[]
    }

export interface ArchitectureStepNode {
  id: string
  title: string
  subtitle: string
  layer: string
  status: ImplementationStatus
}

export interface ArchitectureFlowConnection {
  fromLabel: string
  toLabel: string
  protocolOrAction: string
  status: ImplementationStatus
}

export interface ArchitectureExtension {
  title: string
  connectionLabel: string
  rationale: string
}

export interface ProjectArchitectureSpec {
  summary: string
  primaryFlowLabel: string
  nodes: readonly ArchitectureStepNode[]
  connections: readonly ArchitectureFlowConnection[]
  plannedExtensions: readonly ArchitectureExtension[]
}

export interface FeatureBreakdownItem {
  title: string
  detail: string
  status: ImplementationStatus
}

export interface TechStackEntry {
  name: string
  category: string
  role: string
}

export interface WorkflowStep {
  stepNumber: string
  title: string
  detail: string
}

export interface ProjectCaseStudyData {
  id:
    | 'hospital-ai-receptionist'
    | 'prime-nest-realty'
    | 'hospital-whatsapp-assistant'
  indexNumber: string
  name: string
  category: string
  buildStatusLabel: string
  buildDisclaimer: string
  shortDescription: string
  cardHighlights: readonly string[]
  cardTechnologies: readonly string[]
  media: ProjectMedia
  overview: string
  businessProblem: string
  projectObjective: string
  featureBreakdown: readonly FeatureBreakdownItem[]
  proposedAndImplementedSolution: string
  architecture: ProjectArchitectureSpec
  workflowExplanation: readonly WorkflowStep[]
  technologiesUsed: readonly TechStackEntry[]
  testingAndValidation: readonly string[]
  technicalChallenges: readonly string[]
  futureImprovements: readonly string[]
  omittedOrUnverifiedNotes: readonly string[]
}
