export type Project = {
  slug: string
  name: string
  category: string
  period: string
  summary: string
  stack: string[]
  status: string
}

export type Portfolio = {
  name: string
  role: string
  location: string
  summary: string
  focus_areas: string[]
  projects: Project[]
}
