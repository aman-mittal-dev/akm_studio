// import { demoEvents } from '../data/events'
// import type { EventLifecycle, EventRecord, RsvpRecord } from '../data/types'

// const EVENTS_KEY = 'mohur_events_v1'
// const EVENTS_SCHEMA_KEY = 'mohur_events_schema'
// const RSVP_KEY = 'mohur_rsvps_v1'

// const read = <T,>(key: string, fallback: T): T => {
//   try {
//     const value = localStorage.getItem(key)
//     return value ? JSON.parse(value) as T : fallback
//   } catch {
//     return fallback
//   }
// }

// const write = <T,>(key: string, value: T) => localStorage.setItem(key, JSON.stringify(value))

// export const normalizeEvent = (event: EventRecord): EventRecord => ({
//   ...event,
//   endDate: event.endDate || event.date,
//   archiveDate: event.archiveDate || event.expiryDate,
//   expiryDate: event.archiveDate || event.expiryDate,
//   heroImage: event.heroImage === undefined ? event.gallery?.[0] || null : event.heroImage,
//   heroPosition: event.heroPosition || 'center',
//   gallerySettings: Object.assign({
//     autoScroll: false,
//     speed: 'medium',
//     pauseOnHover: true,
//     manualScroll: true,
//   }, event.gallerySettings),
//   wrapUp: Object.assign({
//     enabled: false,
//     headline: 'Thank you for being part of our story',
//     thankYouMessage: 'Your presence made this celebration more meaningful than words can say.',
//     finalGallery: [],
//     aftermovieUrl: '',
//     highlights: [],
//   }, event.wrapUp),
//   ticketing: event.ticketing || { enabled: false },
// })

// export const eventStore = {
//   all(): EventRecord[] {
//     const saved = read<EventRecord[]>(EVENTS_KEY, [])
//     if (!saved.length) {
//       const seeded = demoEvents.map(normalizeEvent)
//       write(EVENTS_KEY, seeded)
//       return seeded
//     }
//     const normalized = saved.map(normalizeEvent)
//     const schema = localStorage.getItem(EVENTS_SCHEMA_KEY)
//     if (schema !== '2') {
//       const introduced = demoEvents.filter((demo) => ['evt-party', 'evt-travel', 'evt-stage'].includes(demo.id) && !normalized.some((event) => event.id === demo.id))
//       normalized.push(...introduced.map(normalizeEvent))
//       localStorage.setItem(EVENTS_SCHEMA_KEY, '2')
//     }
//     if (JSON.stringify(saved) !== JSON.stringify(normalized)) write(EVENTS_KEY, normalized)
//     return normalized
//   },
//   get(slug: string) { return this.all().find((event) => event.slug === slug) },
//   save(event: EventRecord) {
//     const normalized = normalizeEvent(event)
//     const events = this.all()
//     const index = events.findIndex((item) => item.id === event.id)
//     if (index >= 0) events[index] = normalized
//     else events.unshift(normalized)
//     write(EVENTS_KEY, events)
//     return normalized
//   },
//   remove(id: string) { write(EVENTS_KEY, this.all().filter((event) => event.id !== id)) },
//   reset() { write(EVENTS_KEY, demoEvents) },
// }

// export const rsvpStore = {
//   all(): RsvpRecord[] { return read<RsvpRecord[]>(RSVP_KEY, []) },
//   add(record: Omit<RsvpRecord, 'id' | 'createdAt'>) {
//     const next: RsvpRecord = { ...record, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
//     write(RSVP_KEY, [next, ...this.all()])
//     return next
//   },
// }

// const endOfDay = (date: string) => new Date(`${date}T23:59:59`)
// const startOfDay = (date: string) => new Date(`${date}T00:00:00`)

// export const getEventLifecycle = (event: EventRecord, now = new Date()): EventLifecycle => {
//   const normalized = normalizeEvent(event)
//   if (now > endOfDay(normalized.archiveDate)) return 'archived'
//   if (now > endOfDay(normalized.endDate)) return 'completed'
//   if (now < startOfDay(normalized.date)) return 'upcoming'
//   return 'live'
// }

// export const isExpired = (event: EventRecord) => getEventLifecycle(event) === 'archived'





import { demoEvents } from '../data/events'
import type {
  EventLifecycle,
  EventRecord,
  RsvpRecord,
} from '../data/types'

const EVENTS_KEY = 'mohur_events_v1'
const EVENTS_SCHEMA_KEY = 'mohur_events_schema'
const RSVP_KEY = 'mohur_rsvps_v1'

// ------------------------------------------
// Generic localStorage Helpers
// ------------------------------------------

const read = <T,>(key: string, fallback: T): T => {
  try {
    const value = localStorage.getItem(key)

    return value ? (JSON.parse(value) as T) : fallback
  } catch (error) {
    console.error(`Failed to read localStorage key: ${key}`, error)
    return fallback
  }
}

const write = <T,>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Failed to write localStorage key: ${key}`, error)
    throw new Error('Unable to save data in this browser. Please try again.')
  }
}

// ------------------------------------------
// Event Normalization
// ------------------------------------------

export const normalizeEvent = (event: EventRecord): EventRecord => ({
  ...event,

  endDate: event.endDate || event.date,

  archiveDate: event.archiveDate || event.expiryDate,

  expiryDate: event.archiveDate || event.expiryDate,

  heroImage:
    event.heroImage === undefined
      ? event.gallery?.[0] || null
      : event.heroImage,

  heroPosition: event.heroPosition || 'center',

  gallerySettings: Object.assign(
    {
      autoScroll: false,
      speed: 'medium',
      pauseOnHover: true,
      manualScroll: true,
    },
    event.gallerySettings,
  ),

  wrapUp: Object.assign(
    {
      enabled: false,
      headline: 'Thank you for being part of our story',
      thankYouMessage:
        'Your presence made this celebration more meaningful than words can say.',
      finalGallery: [],
      aftermovieUrl: '',
      highlights: [],
    },
    event.wrapUp,
  ),

  ticketing: event.ticketing || {
    enabled: false,
  },
})

// ------------------------------------------
// Event Store
// ------------------------------------------

export const eventStore = {
  all(): EventRecord[] {
    const saved = read<EventRecord[]>(EVENTS_KEY, [])

    if (!saved.length) {
      const seeded = demoEvents.map(normalizeEvent)

      write(EVENTS_KEY, seeded)

      return seeded
    }

    const normalized = saved.map(normalizeEvent)

    const schema = localStorage.getItem(EVENTS_SCHEMA_KEY)

    if (schema !== '2') {
      const introduced = demoEvents.filter(
        (demo) =>
          ['evt-party', 'evt-travel', 'evt-stage'].includes(demo.id) &&
          !normalized.some((event) => event.id === demo.id),
      )

      normalized.push(...introduced.map(normalizeEvent))

      localStorage.setItem(EVENTS_SCHEMA_KEY, '2')
    }

    if (JSON.stringify(saved) !== JSON.stringify(normalized)) {
      write(EVENTS_KEY, normalized)
    }

    return normalized
  },

  get(slug: string): EventRecord | undefined {
    return this.all().find((event) => event.slug === slug)
  },

  save(event: EventRecord): EventRecord {
    const normalized = normalizeEvent(event)
    const events = this.all()

    const index = events.findIndex((item) => item.id === event.id)

    if (index >= 0) {
      events[index] = normalized
    } else {
      events.unshift(normalized)
    }

    write(EVENTS_KEY, events)

    return normalized
  },

  remove(id: string): void {
    const events = this.all().filter((event) => event.id !== id)

    write(EVENTS_KEY, events)
  },

  reset(): void {
    write(EVENTS_KEY, demoEvents.map(normalizeEvent))
  },
}

// ------------------------------------------
// RSVP ID Generator
// ------------------------------------------

const createRsvpId = (): string => {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID()
  }

  return `rsvp_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
}

// ------------------------------------------
// RSVP Store
// ------------------------------------------

export const rsvpStore = {
  all(): RsvpRecord[] {
    return read<RsvpRecord[]>(RSVP_KEY, [])
  },

  add(
    record: Omit<RsvpRecord, 'id' | 'createdAt'>,
  ): RsvpRecord {
    const next: RsvpRecord = {
      ...record,
      id: createRsvpId(),
      createdAt: new Date().toISOString(),
    }

    const existing = this.all()

    write(RSVP_KEY, [next, ...existing])

    return next
  },
}

// ------------------------------------------
// Event Lifecycle Helpers
// ------------------------------------------

const endOfDay = (date: string): Date =>
  new Date(`${date}T23:59:59`)

const startOfDay = (date: string): Date =>
  new Date(`${date}T00:00:00`)

export const getEventLifecycle = (
  event: EventRecord,
  now = new Date(),
): EventLifecycle => {
  const normalized = normalizeEvent(event)

  if (now > endOfDay(normalized.archiveDate)) {
    return 'archived'
  }

  if (now > endOfDay(normalized.endDate)) {
    return 'completed'
  }

  if (now < startOfDay(normalized.date)) {
    return 'upcoming'
  }

  return 'live'
}

export const isExpired = (event: EventRecord): boolean =>
  getEventLifecycle(event) === 'archived'
