import { useMemo, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, GripVertical, ImagePlus, Monitor, Plus, Smartphone, Trash2, X } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router'
import { categoryNames, demoEvents } from '../../data/events'
import type { Ceremony, EventCategory, EventRecord, EventStatus, GallerySpeed, HeroPosition } from '../../data/types'
import { eventStore } from '../../lib/storage'

const createId = (): string => {
  if (
    typeof crypto !== 'undefined' &&
    typeof crypto.randomUUID === 'function'
  ) {
    return crypto.randomUUID()
  }

  return `event_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`
}

const emptyEvent = (): EventRecord => ({
  id: createId(), slug: '', title: '', category: 'hindu', design: 'hindu', status: 'draft', names: '', description: '',
  date: '', endDate: '', time: '', venue: '', address: '', mapUrl: '', contact: '', language: 'English',
  publishDate: new Date().toISOString().slice(0, 10), expiryDate: '', archiveDate: '', ceremonies: [], gallery: [],
  heroImage: null, heroPosition: 'center', quote: '',
  gallerySettings: { autoScroll: false, speed: 'medium', pauseOnHover: true, manualScroll: true },
  wrapUp: { enabled: false, headline: 'Thank you for being part of our story', thankYouMessage: 'Your presence made this celebration more meaningful than words can say.', finalGallery: [], aftermovieUrl: '', highlights: [] },
  ticketing: { enabled: false },
})

const steps = ['Basics', 'Design & content', 'Hero & photos', 'Schedule & story', 'Lifecycle']

export default function EventFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = useMemo(() => id ? eventStore.all().find((event) => event.id === id) : undefined, [id])
  const [event, setEvent] = useState<EventRecord>(existing ? structuredClone(existing) : emptyEvent())
  const [step, setStep] = useState(0)
  const [error, setError] = useState('')
  const [imageError, setImageError] = useState('')

  const update = <K extends keyof EventRecord>(key: K, value: EventRecord[K]) => setEvent((current) => ({ ...current, [key]: value }))
  const validStep = () => {
    if (step === 0 && (!event.title.trim() || !event.slug.trim())) return 'Add an event title and a valid URL slug.'
    if (step === 1 && (!event.names.trim() || !event.description.trim() || !event.date || !event.endDate || !event.time || !event.venue.trim())) return 'Complete the names, description, start and end dates, time and venue.'
    if (step === 3 && !event.ceremonies.length) return 'Add at least one ceremony, activity or itinerary item.'
    if (step === 4 && (!event.publishDate || !event.archiveDate)) return 'Choose publication and archive dates.'
    if (step === 4 && new Date(event.archiveDate) <= new Date(event.endDate)) return 'Archive date must be after the event ends.'
    return ''
  }
  const next = () => {
    const message = validStep()
    if (message) setError(message)
    else { setError(''); setStep((current) => Math.min(steps.length - 1, current + 1)) }
  }
  const save = (status: EventStatus) => {
    const message = validStep()
    if (message) { setError(message); return }
    if (eventStore.all().some((item) => item.slug === event.slug && item.id !== event.id)) { setError('That URL slug is already in use.'); return }
    eventStore.save({ ...event, status, expiryDate: event.archiveDate })
    navigate('/admin/events')
  }
  const addCeremony = () =>
  update('ceremonies', [
    ...event.ceremonies,
    {
      id: createId(),
      name: '',
      date: event.date,
      time: event.time,
      description: '',
    },
  ])
  
  const updateCeremony = (index: number, key: keyof Ceremony, value: string) => update('ceremonies', event.ceremonies.map((item, itemIndex) => itemIndex === index ? { ...item, [key]: value } : item))

  const readImages = (input: ChangeEvent<HTMLInputElement>, currentCount: number, maximum: number, onLoad: (value: string) => void) => {
    const selected = Array.from(input.target.files || [])
    setImageError('')
    if (currentCount + selected.length > maximum) { setImageError(`Keep this collection to ${maximum} images in the browser prototype.`); return }
    selected.forEach((file) => {
      if (file.size > 750_000) { setImageError('Each image must be under 750 KB for safe local browser storage.'); return }
      const reader = new FileReader()
      reader.onload = () => onLoad(String(reader.result))
      reader.readAsDataURL(file)
    })
    input.target.value = ''
  }

  return <div className="mx-auto max-w-5xl">
    <Link to="/admin/events" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black/45"><ArrowLeft size={15}/>Back to events</Link>
    <div className="mt-5 flex flex-wrap items-end justify-between gap-4"><div><p className="admin-kicker">{existing ? 'Edit website' : 'Create website'}</p><h1 className="admin-title">{existing ? event.title : 'A new celebration'}</h1></div><p className="text-xs text-black/40">Step {step + 1} of {steps.length}</p></div>
    <div className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-5">{steps.map((name, index) => <button key={name} onClick={() => index < step && setStep(index)} className={`rounded-xl px-2 py-3 text-[10px] font-bold uppercase tracking-wider sm:text-xs ${index === step ? 'bg-[#15362f] text-white' : index < step ? 'bg-[#dfe9e5] text-[#15362f]' : 'bg-white text-black/35'}`}>{name}</button>)}</div>

    <form onSubmit={(submitEvent: FormEvent) => { submitEvent.preventDefault(); next() }} className="admin-card mt-5 p-5 sm:p-8">
      {step === 0 && <div>
        <FormHead number="01" title="Start with the essentials" copy="Give this project a clear name and choose what kind of experience it is."/>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Field label="Event title"><input className="admin-input" value={event.title} onChange={(input) => update('title', input.target.value)} placeholder="e.g. Maya & Arjun"/></Field>
          <Field label="Public URL slug"><div className="flex items-center rounded-xl border border-black/12 bg-white focus-within:border-[#a47845]"><span className="pl-3 text-xs text-black/35">/event/</span><input className="w-full bg-transparent px-1 py-3 text-sm outline-none" value={event.slug} onChange={(input) => update('slug', input.target.value.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-'))} placeholder="maya-weds-arjun"/></div></Field>
          <Field label="Event category"><select className="admin-input" value={event.category} onChange={(input) => { const value = input.target.value as EventCategory; update('category', value); update('design', value) }}>{Object.entries(categoryNames).map(([key, value]) => <option key={key} value={key}>{value}</option>)}</select></Field>
          <Field label="Language"><input className="admin-input" value={event.language} onChange={(input) => update('language', input.target.value)} placeholder="English / Hindi"/></Field>
        </div>
      </div>}

      {step === 1 && <div>
        <FormHead number="02" title="Make it personal" copy="Choose a distinct visual world and add the practical details guests need."/>
        <p className="admin-label mt-8">Website design</p>
        <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">{(Object.keys(categoryNames) as EventCategory[]).map((key, index) => <button type="button" onClick={() => update('design', key)} key={key} className={`overflow-hidden rounded-xl border-2 text-left ${event.design === key ? 'border-[#a47845]' : 'border-transparent'}`}><img className="h-24 w-full object-cover" src={demoEvents[index].heroImage || demoEvents[index].gallery[0]} alt=""/><span className="block bg-[#f4f2ed] p-3 text-xs font-semibold">{categoryNames[key]}</span></button>)}</div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label="Names / event name"><input className="admin-input" value={event.names} onChange={(input) => update('names', input.target.value)}/></Field>
          <Field label="Time"><input className="admin-input" value={event.time} onChange={(input) => update('time', input.target.value)} placeholder="7:00 PM"/></Field>
          <Field label="Start date"><input className="admin-input" type="date" value={event.date} onChange={(input) => { update('date', input.target.value); if (!event.endDate) update('endDate', input.target.value) }}/></Field>
          <Field label="End date"><input className="admin-input" type="date" min={event.date} value={event.endDate} onChange={(input) => update('endDate', input.target.value)}/></Field>
          <Field label={event.category === 'travel' ? 'Destination / base' : 'Venue'}><input className="admin-input" value={event.venue} onChange={(input) => update('venue', input.target.value)}/></Field>
          <Field label="Full address / meeting point"><input className="admin-input" value={event.address} onChange={(input) => update('address', input.target.value)}/></Field>
          <Field label="Google Maps URL"><input className="admin-input" type="url" value={event.mapUrl} onChange={(input) => update('mapUrl', input.target.value)}/></Field>
          <Field label="Organizer / family contact"><input className="admin-input" value={event.contact} onChange={(input) => update('contact', input.target.value)}/></Field>
          <Field label="Optional quote / important information"><input className="admin-input" value={event.quote || ''} onChange={(input) => update('quote', input.target.value)}/></Field>
          <Field wide label="Event introduction"><textarea className="admin-input min-h-28 resize-none" value={event.description} onChange={(input) => update('description', input.target.value)}/></Field>
        </div>
      </div>}

      {step === 2 && <div>
        <FormHead number="03" title="Set the scene" copy="Manage the hero independently from the Our Story gallery, then check both desktop and mobile crops."/>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-3"><div><p className="admin-label">Hero background image</p><p className="mt-1 text-xs text-black/40">One image, maximum 750 KB. Stored only in this browser.</p></div><div className="flex gap-2">{event.heroImage && <button type="button" onClick={() => update('heroImage', null)} className="rounded-xl border border-black/15 px-4 py-3 text-xs font-bold uppercase tracking-wider">Remove</button>}<label className="admin-primary cursor-pointer"><ImagePlus size={16}/>{event.heroImage ? 'Replace' : 'Upload'}<input onChange={(input) => readImages(input, 0, 1, (value) => update('heroImage', value))} type="file" accept="image/*" className="hidden"/></label></div></div>
        <div className="mt-5"><p className="admin-label">Image position</p><Segmented value={event.heroPosition} values={['top', 'center', 'bottom']} onChange={(value) => update('heroPosition', value as HeroPosition)}/></div>
        <div className="mt-5 grid gap-4 md:grid-cols-[1fr_220px]">
          <HeroPreview event={event} type="desktop"/><HeroPreview event={event} type="mobile"/>
        </div>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-3"><div><p className="admin-label">Our Story gallery</p><p className="mt-1 text-xs text-black/40">Up to 8 separate images, maximum 750 KB each.</p></div><label className="admin-primary cursor-pointer"><ImagePlus size={16}/>Add photos<input onChange={(input) => readImages(input, event.gallery.length, 8, (value) => setEvent((current) => ({ ...current, gallery: [...current.gallery, value] })))} type="file" accept="image/*" multiple className="hidden"/></label></div>
        {imageError && <p className="mt-3 text-sm text-red-700">{imageError}</p>}
        <ImageGrid images={event.gallery} label="Story" onChange={(images) => update('gallery', images)}/>
      </div>}

      {step === 3 && <div>
        <FormHead number="04" title="Shape the experience" copy="Build the itinerary, programme or ceremony schedule and choose how the story gallery behaves."/>
        <div className="mt-8 flex items-center justify-between"><p className="admin-label">Schedule items</p><button type="button" onClick={addCeremony} className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider"><Plus size={15}/>Add item</button></div>
        <div className="mt-3 grid gap-3">{event.ceremonies.map((item, index) => <div key={item.id} className="rounded-xl border border-black/10 p-4"><div className="flex gap-3"><GripVertical size={18} className="mt-3 shrink-0 text-black/25"/><div className="grid flex-1 gap-3 sm:grid-cols-3"><input className="admin-input" placeholder="Item name" value={item.name} onChange={(input) => updateCeremony(index, 'name', input.target.value)}/><input className="admin-input" type="date" value={item.date} onChange={(input) => updateCeremony(index, 'date', input.target.value)}/><input className="admin-input" placeholder="Time" value={item.time} onChange={(input) => updateCeremony(index, 'time', input.target.value)}/><input className="admin-input sm:col-span-3" placeholder="Short description" value={item.description} onChange={(input) => updateCeremony(index, 'description', input.target.value)}/></div><button aria-label={`Remove ${item.name || 'schedule item'}`} type="button" onClick={() => update('ceremonies', event.ceremonies.filter((_, itemIndex) => itemIndex !== index))} className="self-start p-3 text-red-700"><Trash2 size={17}/></button></div></div>)}</div>
        <div className="mt-10 rounded-2xl bg-[#f2f0eb] p-5 sm:p-6"><h3 className="font-display text-3xl">Our Story movement</h3><p className="mt-1 text-xs text-black/45">Auto-scroll only activates when the gallery has more than three photos.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <Toggle label="Automatic right-to-left scrolling" checked={event.gallerySettings.autoScroll} onChange={(checked) => update('gallerySettings', { ...event.gallerySettings, autoScroll: checked })}/>
            <Toggle label="Allow manual scrolling" checked={event.gallerySettings.manualScroll} onChange={(checked) => update('gallerySettings', { ...event.gallerySettings, manualScroll: checked })}/>
            <Toggle label="Pause animation on hover" checked={event.gallerySettings.pauseOnHover} onChange={(checked) => update('gallerySettings', { ...event.gallerySettings, pauseOnHover: checked })}/>
            <div><p className="admin-label">Animation speed</p><Segmented value={event.gallerySettings.speed} values={['slow', 'medium', 'fast']} onChange={(value) => update('gallerySettings', { ...event.gallerySettings, speed: value as GallerySpeed })}/></div>
          </div>
        </div>
      </div>}

      {step === 4 && <div>
        <FormHead number="05" title="Plan the full lifecycle" copy="Move gracefully from upcoming to live, wrap-up and finally an archived page."/>
        <div className="mt-8 grid gap-5 sm:grid-cols-2"><Field label="Publication date"><input className="admin-input" type="date" value={event.publishDate} onChange={(input) => update('publishDate', input.target.value)}/></Field><Field label="Archive / expiry date"><input className="admin-input" type="date" min={event.endDate} value={event.archiveDate} onChange={(input) => { update('archiveDate', input.target.value); update('expiryDate', input.target.value) }}/></Field></div>
        <div className="mt-8 rounded-2xl border border-black/10 p-5 sm:p-6">
          <Toggle label="Show a completed event wrap-up after the end date" checked={event.wrapUp.enabled} onChange={(checked) => update('wrapUp', { ...event.wrapUp, enabled: checked })}/>
          {event.wrapUp.enabled && <div className="mt-6 grid gap-5">
            <Field label="Closing headline"><input className="admin-input" value={event.wrapUp.headline} onChange={(input) => update('wrapUp', { ...event.wrapUp, headline: input.target.value })}/></Field>
            <Field label="Thank-you message"><textarea className="admin-input min-h-24 resize-none" value={event.wrapUp.thankYouMessage} onChange={(input) => update('wrapUp', { ...event.wrapUp, thankYouMessage: input.target.value })}/></Field>
            <Field label="Optional aftermovie / video URL"><input className="admin-input" type="url" value={event.wrapUp.aftermovieUrl} onChange={(input) => update('wrapUp', { ...event.wrapUp, aftermovieUrl: input.target.value })} placeholder="https://…"/></Field>
            <Field label="Highlights (one per line)"><textarea className="admin-input min-h-24 resize-none" value={event.wrapUp.highlights.join('\n')} onChange={(input) => update('wrapUp', { ...event.wrapUp, highlights: input.target.value.split('\n').filter(Boolean) })}/></Field>
            <div>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div><p className="admin-label">Final memories gallery</p><p className="mt-1 text-xs text-black/40">Optional. The main gallery is used when this is empty.</p></div>
                <label className="admin-primary cursor-pointer"><ImagePlus size={16}/>Add memories<input onChange={(input) => readImages(input, event.wrapUp.finalGallery.length, 6, (value) => setEvent((current) => ({ ...current, wrapUp: { ...current.wrapUp, finalGallery: [...current.wrapUp.finalGallery, value] } })))} type="file" accept="image/*" multiple className="hidden"/></label>
              </div>
              <ImageGrid images={event.wrapUp.finalGallery} label="Final memory" onChange={(images) => update('wrapUp', { ...event.wrapUp, finalGallery: images })}/>
            </div>
          </div>}
        </div>
        <div className="mt-7 rounded-2xl bg-[#edf1ee] p-5"><p className="text-xs font-bold uppercase tracking-wider text-black/40">Lifecycle summary</p><div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold"><span className="rounded-full bg-white px-3 py-2">Upcoming</span><span>→</span><span className="rounded-full bg-white px-3 py-2">Live</span><span>→</span><span className="rounded-full bg-white px-3 py-2">{event.wrapUp.enabled ? 'Completed wrap-up' : 'Closed page'}</span><span>→</span><span className="rounded-full bg-white px-3 py-2">Archived</span></div><p className="mt-4 text-xs text-black/45">RSVP remains separate from future paid ticket booking. No ticketing or payment functionality is enabled.</p></div>
        {existing && event.wrapUp.enabled && <Link target="_blank" to={`/event/${event.slug}/wrapup-preview`} className="mt-4 inline-flex text-xs font-bold uppercase tracking-wider text-[#15362f]">Preview completed experience ↗</Link>}
      </div>}

      {error && <p className="mt-6 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-6"><button type="button" disabled={step === 0} onClick={() => { setError(''); setStep((current) => current - 1) }} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider disabled:opacity-25"><ArrowLeft size={16}/>Previous</button><div className="flex gap-2">{step === steps.length - 1 && <button type="button" onClick={() => save('draft')} className="rounded-xl border border-black/15 px-5 py-3 text-xs font-bold uppercase tracking-wider">Save draft</button>}<button type="submit" onClick={step === steps.length - 1 ? (click) => { click.preventDefault(); save('published') } : undefined} className="admin-primary">{step === steps.length - 1 ? 'Publish website' : <>Continue<ArrowRight size={16}/></>}</button></div></div>
    </form>
  </div>
}

function HeroPreview({ event, type }: { event: EventRecord; type: 'desktop' | 'mobile' }) {
  const Icon = type === 'desktop' ? Monitor : Smartphone
  return <div><p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-black/45"><Icon size={14}/>{type} preview</p><div className={`relative grid overflow-hidden rounded-xl bg-[#15362f] text-center text-white ${type === 'desktop' ? 'aspect-[16/7]' : 'mx-auto aspect-[9/14] max-w-[220px]'}`}>{event.heroImage && <img src={event.heroImage} style={{ objectPosition: event.heroPosition }} className="absolute inset-0 h-full w-full object-cover opacity-55" alt=""/>}<div className="absolute inset-0 bg-black/25"/><div className="relative m-auto p-4"><p className="text-[8px] uppercase tracking-[.25em]">Preview</p><p className={`mt-2 font-display ${type === 'desktop' ? 'text-4xl' : 'text-3xl'}`}>{event.names || event.title || 'Your event'}</p></div></div></div>
}

function ImageGrid({ images, label, onChange }: { images: string[]; label: string; onChange: (images: string[]) => void }) {
  return <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">{images.map((image, index) => <div className="relative aspect-[4/3] overflow-hidden rounded-xl" key={`${image.slice(0, 30)}-${index}`}><img src={image} className="h-full w-full object-cover" alt=""/><button aria-label={`Remove ${label} ${index + 1}`} type="button" onClick={() => onChange(images.filter((_, itemIndex) => itemIndex !== index))} className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-white shadow"><X size={15}/></button><div className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-1 text-[9px] text-white">{label} {index + 1}</div>{index > 0 && <button type="button" onClick={() => { const reordered = [...images]; [reordered[index - 1], reordered[index]] = [reordered[index], reordered[index - 1]]; onChange(reordered) }} className="absolute bottom-2 right-2 rounded bg-white px-2 py-1 text-[9px] font-bold">Move left</button>}</div>)}</div>
}

function Segmented({ value, values, onChange }: { value: string; values: string[]; onChange: (value: string) => void }) {
  return <div className="mt-2 flex w-fit rounded-xl bg-[#ebe7df] p-1">{values.map((option) => <button type="button" key={option} onClick={() => onChange(option)} className={`rounded-lg px-4 py-2 text-[10px] font-bold uppercase tracking-wider ${value === option ? 'bg-white text-[#15362f] shadow-sm' : 'text-black/40'}`}>{option}</button>)}</div>
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-black/10 bg-white p-4 text-sm font-medium"><span>{label}</span><input className="peer sr-only" type="checkbox" checked={checked} onChange={(input) => onChange(input.target.checked)}/><span className="relative h-6 w-11 shrink-0 rounded-full bg-black/15 transition peer-checked:bg-[#15362f] after:absolute after:left-1 after:top-1 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition after:content-[''] peer-checked:after:translate-x-5"/></label>
}

function Field({ label, wide = false, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return <label className={`admin-label ${wide ? 'sm:col-span-2' : ''}`}>{label}{children}</label>
}

function FormHead({ number, title, copy }: { number: string; title: string; copy: string }) {
  return <div><p className="admin-kicker">{number}</p><h2 className="font-display text-4xl">{title}</h2><p className="mt-2 text-sm text-black/45">{copy}</p></div>
}
