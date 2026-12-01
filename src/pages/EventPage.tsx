import { Navigate, useParams, useSearchParams } from 'react-router'
import { themes } from '../data/events'
import { eventStore, getEventLifecycle } from '../lib/storage'
import { CompletedEventPage, ContactSection, EventFooter, EventHero, EventNavbar, EventTimeline, ExpiredEventPage, InvitationSection, PhotoGallery, RSVPForm, VenueSection } from '../components/event/EventSections'

export default function EventPage() {
  const { slug = '', preview } = useParams()
  const [searchParams] = useSearchParams()
  const event = eventStore.get(slug)
  if (!event || event.status !== 'published') return <Navigate to="/not-found" replace />
  const theme = themes[event.design]
  const lifecycle = getEventLifecycle(event)
  if ((preview === 'wrapup-preview' || searchParams.get('preview') === 'wrapup') && event.wrapUp.enabled) return <CompletedEventPage event={event} theme={theme} />
  if (preview === 'archived-preview' || searchParams.get('preview') === 'archived') return <ExpiredEventPage event={event} theme={theme} />
  if (lifecycle === 'archived') return <ExpiredEventPage event={event} theme={theme} />
  if (lifecycle === 'completed' && event.wrapUp.enabled) return <CompletedEventPage event={event} theme={theme} />
  if (lifecycle === 'completed') return <ExpiredEventPage event={event} theme={theme} />
  return <main style={{ backgroundColor: '#fffdf9', color: theme.ink, fontFamily: theme.font }}>
    <EventNavbar event={event} theme={theme}/><EventHero event={event} theme={theme}/><InvitationSection event={event} theme={theme}/>
    <EventTimeline event={event} theme={theme}/><VenueSection event={event} theme={theme}/><PhotoGallery event={event} theme={theme}/>
    <RSVPForm event={event} theme={theme}/><ContactSection event={event} theme={theme}/><EventFooter event={event} theme={theme}/>
  </main>
}
