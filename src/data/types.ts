export type EventCategory = 'hindu' | 'muslim' | 'sikh' | 'christian' | 'housewarming' | 'birthday' | 'party' | 'travel' | 'stage'
export type EventStatus = 'published' | 'draft'
export type EventLifecycle = 'upcoming' | 'live' | 'completed' | 'archived'
export type GallerySpeed = 'slow' | 'medium' | 'fast'
export type HeroPosition = 'top' | 'center' | 'bottom'

export interface GallerySettings {
  autoScroll: boolean
  speed: GallerySpeed
  pauseOnHover: boolean
  manualScroll: boolean
}

export interface WrapUpSettings {
  enabled: boolean
  headline: string
  thankYouMessage: string
  finalGallery: string[]
  aftermovieUrl: string
  highlights: string[]
}

// Reserved for a future, separate ticketing domain. RSVP remains guest intent,
// while these identifiers can later connect an event to inventory and bookings.
export interface TicketingExtension {
  enabled: false
  ticketTypeIds?: string[]
}

export interface Ceremony {
  id: string
  name: string
  date: string
  time: string
  description: string
}

export interface EventRecord {
  id: string
  slug: string
  title: string
  category: EventCategory
  design: EventCategory
  status: EventStatus
  names: string
  description: string
  date: string
  time: string
  venue: string
  address: string
  mapUrl: string
  contact: string
  language: string
  publishDate: string
  expiryDate: string
  endDate: string
  archiveDate: string
  ceremonies: Ceremony[]
  gallery: string[]
  heroImage: string | null
  heroPosition: HeroPosition
  gallerySettings: GallerySettings
  wrapUp: WrapUpSettings
  ticketing?: TicketingExtension
  quote?: string
}

export interface RsvpRecord {
  id: string
  eventId: string
  eventTitle: string
  name: string
  contact: string
  guests: number
  attending: 'yes' | 'no'
  message?: string
  createdAt: string
}

export interface EventTheme {
  id: EventCategory
  eyebrow: string
  primary: string
  accent: string
  surface: string
  ink: string
  font: string
  display: string
  motif: string
  invitationTitle: string
}
