import type { LucideIcon } from "lucide-react"

export type ProjectStatus = "public" | "demo-only" | "private"

export type ProjectType = "saas" | "desktop" | "client" | "whitelabel"

export interface Technology {
  name: string
  icon?: LucideIcon
}

export interface ProjectResult {
  label: string
  value: string
}

export interface ProjectHighlight {
  title: string
  description: string
  icon?: string
}

export interface ProjectTestimonial {
  author: string
  role?: string
  text: string
}

export interface ProjectStep {
  step: number
  title: string
  description: string
}

export interface ProjectCapabilityGroup {
  title: string
  summary?: string
  items: string[]
}

export interface ProjectEngineeringDecision {
  title: string
  problem: string
  discarded?: string
  solution: string
}

export interface ProjectTechGroup {
  category: string
  items: string[]
}

export interface ProjectScopeItem {
  label: string
  value: string
  detail?: string
}

export interface ProjectCaseStudy {
  executiveSummary: string
  role: string
  operationStatus: string
  context: {
    problem: string
    audience: string
  }
  architecture: {
    summary: string
    decisions: ProjectEngineeringDecision[]
  }
  capabilities: ProjectCapabilityGroup[]
  scope?: ProjectScopeItem[]
  techGroups?: ProjectTechGroup[]
}

export interface ProjectDetails {
  id: string
  title: string
  tagline?: string
  description: string
  longDescription: string
  image: string
  images?: string[]
  imageAlts?: string[]
  status: ProjectStatus
  type: ProjectType
  technologies: Technology[]
  demoUrl?: string
  storeUrl?: string
  operatingSystem?: string
  codeUrl?: string
  contactUrl?: string
  landingPageUrl?: string
  features?: string[]
  challenges?: string[]
  results?: ProjectResult[]
  highlights?: ProjectHighlight[]
  testimonial?: ProjectTestimonial
  targetAudience?: string
  steps?: ProjectStep[]
  caseStudy?: ProjectCaseStudy
  year: number
  category: string
  client?: string
}
