import { useEffect, useState, type CSSProperties, type FormEvent } from 'react'
import { CalendarDays, CheckCircle2, Clock3, ExternalLink, MapPin, Menu, Phone, X } from 'lucide-react'
import type { EventRecord, EventTheme } from '../../data/types'
import { rsvpStore } from '../../lib/storage'

export function EventNavbar({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  const [open, setOpen] = useState(false)
  const links = ['Invitation', 'Schedule', 'Venue', 'Gallery', 'RSVP']
  return (
    <nav className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 text-white">
        <a href="#top" className="text-sm font-semibold uppercase tracking-[.25em]">{event.names}</a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => <a key={link} className="text-xs uppercase tracking-[.18em] opacity-80 transition hover:opacity-100" href={`#${link.toLowerCase()}`}>{link}</a>)}
        </div>
        <button className="rounded-full border border-white/30 p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X size={19}/> : <Menu size={19}/>}</button>
      </div>
      {open && <div className="mx-4 grid gap-1 rounded-2xl bg-white p-3 text-sm shadow-xl md:hidden" style={{ color: theme.ink }}>
        {links.map((link) => <a key={link} className="rounded-xl px-4 py-3" href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
      </div>}
    </nav>
  )
}

export function CountdownTimer({ date, accent }: { date: string; accent: string }) {
  const calculate = () => {
    const difference = Math.max(0, new Date(`${date}T00:00:00`).getTime() - Date.now())
    return {
      Days: Math.floor(difference / 86400000),
      Hours: Math.floor(difference / 3600000) % 24,
      Minutes: Math.floor(difference / 60000) % 60,
      Seconds: Math.floor(difference / 1000) % 60,
    }
  }
  const [time, setTime] = useState(calculate)
  useEffect(() => {
    const interval = window.setInterval(() => setTime(calculate()), 1000)
    return () => window.clearInterval(interval)
  }, [date])
  return <div className="grid grid-cols-4 gap-2 sm:gap-5">{Object.entries(time).map(([label, value]) => (
    <div key={label} className="text-center"><strong className="block text-2xl font-light sm:text-4xl" style={{ color: accent }}>{String(value).padStart(2, '0')}</strong><span className="mt-1 block text-[9px] uppercase tracking-[.2em] opacity-60">{label}</span></div>
  ))}</div>
}

export function EventHero({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  const isBirthday = theme.id === 'birthday'
  const isModern = ['party', 'travel', 'stage'].includes(theme.id)
  return (
    <header id="top" className={`relative flex min-h-[92svh] items-center justify-center overflow-hidden px-5 py-28 text-center text-white ${isBirthday ? 'rounded-b-[3rem]' : ''}`} style={{ backgroundColor: theme.primary }}>
      {event.heroImage && <img src={event.heroImage} style={{ objectPosition: event.heroPosition }} className={`absolute inset-0 h-full w-full object-cover ${isModern ? 'opacity-55' : 'opacity-30 mix-blend-luminosity'}`} alt="" />}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" />
      {theme.id === 'muslim' && <div className="absolute -right-24 top-14 h-72 w-72 rounded-full border border-white/15 before:absolute before:inset-10 before:rounded-full before:border before:border-white/15" />}
      {theme.id === 'birthday' && <><span className="absolute left-[10%] top-[20%] h-5 w-5 rotate-12 bg-[#f4c752]"/><span className="absolute bottom-[24%] right-[12%] h-7 w-3 -rotate-12 bg-[#ef8582]"/></>}
      {theme.id === 'party' && <div className="absolute inset-x-8 top-24 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />}
      {theme.id === 'travel' && <div className="absolute bottom-0 left-0 h-36 w-full bg-[linear-gradient(165deg,transparent_49%,rgba(22,75,91,.8)_50%)]" />}
      {theme.id === 'stage' && <><div className="absolute left-0 top-0 h-full w-[14vw] bg-black/30"/><div className="absolute right-0 top-0 h-full w-[14vw] bg-black/30"/></>}
      <div className="relative z-10 mx-auto max-w-4xl">
        <p className="mb-7 text-xs uppercase tracking-[.35em] sm:text-sm">{theme.eyebrow}</p>
        <span className="mb-4 block text-3xl opacity-80" style={{ color: theme.accent }}>{theme.motif}</span>
        <h1 className="text-6xl font-normal leading-[.9] sm:text-8xl lg:text-[7rem]" style={{ fontFamily: theme.display }}>{event.names}</h1>
        <div className="mx-auto my-8 h-px w-20" style={{ backgroundColor: theme.accent }} />
        <p className="text-sm uppercase tracking-[.25em]">{new Date(`${event.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · {event.venue}</p>
      </div>
    </header>
  )
}

export function InvitationSection({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  const dateLabel = theme.id === 'travel' ? 'Destination notes' : theme.id === 'stage' ? 'On the programme' : theme.id === 'party' ? 'Your invitation' : theme.invitationTitle
  return (
    <section id="invitation" className="px-5 py-20 text-center sm:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="mb-5 text-xs uppercase tracking-[.3em]" style={{ color: theme.primary }}>{dateLabel}</p>
        <h2 className="text-4xl leading-tight sm:text-6xl" style={{ fontFamily: theme.display }}>{event.description}</h2>
        {event.quote && <p className="mx-auto mt-10 max-w-xl border-y py-6 text-lg italic opacity-70" style={{ borderColor: `${theme.accent}55` }}>{event.quote}</p>}
        <div className="mx-auto mt-12 max-w-md"><CountdownTimer date={event.date} accent={theme.primary}/></div>
      </div>
    </section>
  )
}

export function EventTimeline({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  const heading = theme.id === 'travel' ? 'The Itinerary' : theme.id === 'stage' ? 'The Programme' : theme.id === 'party' ? 'The Line-up' : 'The Festivities'
  return (
    <section id="schedule" className="px-5 py-20 sm:py-28" style={{ backgroundColor: theme.primary, color: '#fff' }}>
      <div className="mx-auto max-w-5xl">
        <header className="mb-14 text-center"><span className="text-2xl" style={{ color: theme.accent }}>{theme.motif}</span><p className="mt-3 text-xs uppercase tracking-[.3em] opacity-60">{theme.id === 'travel' ? 'Day by day' : 'Order of events'}</p><h2 className="mt-3 text-5xl sm:text-6xl" style={{ fontFamily: theme.display }}>{heading}</h2></header>
        <div className="grid gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-3">
          {event.ceremonies.map((item, index) => <article key={item.id} className="bg-white/[.06] p-8 backdrop-blur-sm">
            <span className="text-xs tracking-[.2em] opacity-50">0{index + 1}</span><h3 className="mt-7 text-3xl" style={{ fontFamily: theme.display }}>{item.name}</h3>
            <p className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[.14em]"><CalendarDays size={15} color={theme.accent}/>{new Date(`${item.date}T00:00:00`).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</p>
            <p className="mt-2 flex items-center gap-2 text-xs uppercase tracking-[.14em]"><Clock3 size={15} color={theme.accent}/>{item.time}</p>
            <p className="mt-5 text-sm leading-6 opacity-65">{item.description}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}

export function VenueSection({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  return <section id="venue" className="px-5 py-20 sm:py-28"><div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] md:grid-cols-[1.1fr_.9fr]" style={{ backgroundColor: theme.surface }}>
    <div className="min-h-80 bg-cover bg-center" style={{ backgroundImage: `url(${event.gallery[1] || event.gallery[0]})` }} />
    <div className="flex flex-col justify-center p-9 sm:p-14">
      <MapPin size={27} style={{ color: theme.primary } as CSSProperties}/><p className="mt-6 text-xs uppercase tracking-[.28em] opacity-60">Meet us here</p>
      <h2 className="mt-3 text-4xl sm:text-5xl" style={{ fontFamily: theme.display }}>{event.venue}</h2><p className="mt-4 leading-7 opacity-65">{event.address}</p>
      <a className="mt-8 inline-flex w-fit items-center gap-2 border-b pb-2 text-xs font-bold uppercase tracking-[.18em]" style={{ borderColor: theme.accent }} href={event.mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <span>↗</span></a>
    </div>
  </div></section>
}

export function PhotoGallery({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  const scrolling = event.gallerySettings.autoScroll && event.gallery.length > 3
  if (scrolling) {
    const speed = { slow: '55s', medium: '36s', fast: '22s' }[event.gallerySettings.speed]
    return <section id="gallery" className="overflow-hidden px-0 py-20 text-center sm:py-28" style={{ backgroundColor: theme.surface }}>
      <p className="px-5 text-xs uppercase tracking-[.3em]" style={{ color: theme.primary }}>A few favourite moments</p><h2 className="mt-3 px-5 text-5xl sm:text-6xl" style={{ fontFamily: theme.display }}>Our Story</h2>
      <div className={`gallery-viewport mt-12 ${event.gallerySettings.manualScroll ? 'overflow-x-auto' : 'overflow-hidden'}`} aria-label={`${event.names} continuously scrolling photo gallery`}>
        <div className={`gallery-track ${event.gallerySettings.pauseOnHover ? 'gallery-pause' : ''}`} style={{ '--gallery-duration': speed } as CSSProperties}>
          {[0, 1].map((group) => <div className="gallery-group" aria-hidden={group === 1} key={group}>{event.gallery.map((image, i) => <img key={`${group}-${image}-${i}`} src={image} alt={group === 0 ? `${event.names} gallery ${i + 1}` : ''} className="h-72 w-[78vw] max-w-sm shrink-0 rounded-2xl object-cover sm:h-96 sm:w-[28rem]"/>)}</div>)}
        </div>
      </div>
    </section>
  }
  return <section id="gallery" className="px-5 py-20 text-center sm:py-28" style={{ backgroundColor: theme.surface }}><div className="mx-auto max-w-6xl">
    <p className="text-xs uppercase tracking-[.3em]" style={{ color: theme.primary }}>A few favourite moments</p><h2 className="mt-3 text-5xl sm:text-6xl" style={{ fontFamily: theme.display }}>Our Story</h2>
    <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">{event.gallery.map((image, i) => <img key={`${image}-${i}`} src={image} alt={`${event.names} gallery ${i + 1}`} className={`h-full min-h-56 w-full object-cover ${i === 0 ? 'col-span-2 aspect-[1.8] md:col-span-1 md:aspect-[3/4]' : 'aspect-[3/4]'}`}/>)}</div>
  </div></section>
}

export function RSVPForm({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  const [success, setSuccess] = useState(false)
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    rsvpStore.add({ eventId: event.id, eventTitle: event.title, name: String(data.get('name')), contact: String(data.get('contact')), guests: Number(data.get('guests')), attending: String(data.get('attending')) as 'yes' | 'no', message: String(data.get('message') || '') })
    setSuccess(true)
    e.currentTarget.reset()
  }
  return <section id="rsvp" className="px-5 py-20 sm:py-28"><div className="mx-auto max-w-4xl rounded-[2rem] p-7 sm:p-14" style={{ backgroundColor: theme.primary, color: '#fff' }}>
    <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs uppercase tracking-[.3em] opacity-60">Kindly respond</p><h2 className="mt-4 text-5xl" style={{ fontFamily: theme.display }}>Will you join us?</h2><p className="mt-5 text-sm leading-6 opacity-65">Please reply by one month before the celebration. We can’t wait to celebrate with you.</p></div>
    {success ? <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl bg-white p-8 text-center" style={{ color: theme.ink }}><CheckCircle2 size={36} style={{ color: theme.primary }}/><h3 className="mt-4 text-3xl" style={{ fontFamily: theme.display }}>Thank you!</h3><p className="mt-2 text-sm opacity-60">Your response has been received.</p><button className="mt-6 text-xs font-bold uppercase tracking-widest" onClick={() => setSuccess(false)}>Send another response</button></div> :
    <form onSubmit={submit} className="grid gap-4">
      <input required name="name" placeholder="Your full name" className="event-input"/><input required name="contact" placeholder="Email or phone" className="event-input"/>
      <div className="grid grid-cols-2 gap-4"><select name="attending" className="event-input"><option value="yes">Joyfully attending</option><option value="no">Unable to attend</option></select><input required min="1" max="10" defaultValue="1" name="guests" type="number" className="event-input"/></div>
      <textarea name="message" placeholder="A note for the hosts (optional)" className="event-input min-h-24 resize-none"/>
      <button className="rounded-full px-6 py-4 text-xs font-bold uppercase tracking-[.2em] transition hover:brightness-105" style={{ backgroundColor: theme.accent, color: theme.ink }}>Send RSVP</button>
    </form>}</div>
  </div></section>
}

export function ContactSection({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  return <section className="px-5 pb-20 text-center"><p className="text-xs uppercase tracking-[.25em] opacity-50">Questions for the family?</p><a className="mt-4 inline-flex items-center gap-2 text-lg" href={`tel:${event.contact}`} style={{ color: theme.primary }}><Phone size={17}/>{event.contact}</a></section>
}

export function EventFooter({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  return <footer className="px-5 py-10 text-center text-xs" style={{ backgroundColor: theme.primary, color: '#fff' }}><span className="text-xl" style={{ color: theme.accent }}>{theme.motif}</span><p className="mt-3 uppercase tracking-[.25em] opacity-60">{event.names} · {new Date(`${event.date}T00:00:00`).getFullYear()}</p><p className="mt-5 opacity-40">Website crafted by Mohur Studio</p></footer>
}

export function ExpiredEventPage({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  return <main className="grid min-h-screen place-items-center px-5 text-center" style={{ backgroundColor: theme.surface, color: theme.ink }}><div className="max-w-lg"><span className="text-4xl" style={{ color: theme.accent }}>{theme.motif}</span><p className="mt-7 text-xs uppercase tracking-[.3em]">A beautiful chapter</p><h1 className="mt-5 text-6xl" style={{ fontFamily: theme.display }}>{event.names}</h1><p className="mt-6 leading-7 opacity-60">This celebration website has now closed. Thank you for being part of these cherished memories.</p><a href="/" className="mt-9 inline-block rounded-full px-6 py-3 text-xs font-bold uppercase tracking-widest text-white" style={{ backgroundColor: theme.primary }}>Visit Mohur Studio</a></div></main>
}

export function CompletedEventPage({ event, theme }: { event: EventRecord; theme: EventTheme }) {
  const photos = event.wrapUp.finalGallery.length ? event.wrapUp.finalGallery : event.gallery
  return <main className="min-h-screen overflow-hidden" style={{ backgroundColor: theme.surface, color: theme.ink, fontFamily: theme.font }}>
    <section className="relative flex min-h-[68svh] items-end overflow-hidden px-5 py-16 text-white sm:py-24">
      {photos[0] && <img src={photos[0]} className="absolute inset-0 h-full w-full object-cover" alt=""/>}<div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30"/>
      <div className="relative mx-auto w-full max-w-6xl"><p className="text-xs uppercase tracking-[.3em]" style={{ color: theme.accent }}>The celebration continues in memory</p><h1 className="mt-5 max-w-4xl text-6xl leading-[.9] sm:text-8xl" style={{ fontFamily: theme.display }}>{event.wrapUp.headline}</h1><p className="mt-6 max-w-xl leading-7 text-white/70">{event.wrapUp.thankYouMessage}</p></div>
    </section>
    {event.wrapUp.highlights.length > 0 && <section className="px-5 py-16"><div className="mx-auto max-w-6xl"><p className="text-xs uppercase tracking-[.25em]" style={{ color: theme.primary }}>Moments we’ll keep</p><div className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-black/10 md:grid-cols-3">{event.wrapUp.highlights.map((highlight, i) => <div key={`${highlight}-${i}`} className="bg-white/70 p-7"><span className="text-xs opacity-35">0{i + 1}</span><p className="mt-8 text-2xl" style={{ fontFamily: theme.display }}>{highlight}</p></div>)}</div></div></section>}
    <section className="px-5 py-16"><div className="mx-auto max-w-6xl"><div className="grid grid-cols-2 gap-3 md:grid-cols-4">{photos.map((photo, i) => <img key={`${photo}-${i}`} src={photo} alt={`${event.names} closing memory ${i + 1}`} className={`h-full min-h-48 w-full rounded-xl object-cover ${i === 0 ? 'col-span-2 row-span-2' : ''}`}/>)}</div>
    {event.wrapUp.aftermovieUrl && <a href={event.wrapUp.aftermovieUrl} target="_blank" rel="noreferrer" className="mx-auto mt-12 flex w-fit items-center gap-2 rounded-full px-6 py-4 text-xs font-bold uppercase tracking-widest text-white" style={{ backgroundColor: theme.primary }}>Watch the aftermovie <ExternalLink size={15}/></a>}</div></section>
    <EventFooter event={event} theme={theme}/>
  </main>
}
