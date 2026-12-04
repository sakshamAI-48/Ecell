export interface Event {
  id: string
  title: string
  category: 'conclave' | 'competition' | 'workshop' | 'orientation'
  description: string
  longDescription?: string
  date?: string
  venue?: string
  participants?: number
  badge?: string
  rules?: string[]
  highlights?: string[]
  icon: string
  image?: string
}

export interface TeamMember {
  name: string
  role: string
  domain: string
  department?: string
  image?: string
  linkedin?: string
}

export interface Startup {
  name: string
  founder: string
  category: string
  description: string
  stage: 'idea' | 'prototype' | 'mvp' | 'growth'
  year: number
}

export interface Mentor {
  name: string
  expertise: string
  organization: string
  bio: string
  image?: string
}

export interface GalleryItem {
  id: string
  title: string
  event: string
  year: number
  category: 'photo' | 'video'
  color: string
  image: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  tag: string
  excerpt: string
  image: string
  url: string
}

export interface Pitch {
  id: string
  teamName: string
  idea: string
  category: string
  askAmount: number
  currentFunding: number
  description: string
}
