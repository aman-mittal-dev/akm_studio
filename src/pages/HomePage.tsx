// import { useState } from 'react'
// import { ArrowRight, Check, ChevronDown, Menu, MessageCircle, Sparkles, X } from 'lucide-react'
// import { Link } from 'react-router'
// import { Brand } from '../components/ui/Brand'
// import { categoryNames, demoEvents } from '../data/events'

// const testimonials = [
//   { quote: 'The website felt completely ours—every detail was thoughtful, and our guests kept asking who designed it.', name: 'Demo testimonial · Rhea & Kunal' },
//   { quote: 'Our relatives opened it easily on WhatsApp, found every ceremony, and RSVP’d without calling us once.', name: 'Demo testimonial · The Anand family' },
// ]
// const faqs = [
//   ['How quickly can our event website be ready?', 'Most signature websites are ready for review within 5–7 working days after we receive your content.'],
//   ['Can we use our own photographs and wording?', 'Absolutely. Every design is personalised with your story, photographs, ceremony details, language and family contacts.'],
//   ['Will it work well on mobile phones?', 'Yes. Every experience is mobile-first and designed especially for guests opening links from WhatsApp.'],
//   ['Can we make changes after publishing?', 'Yes. Your package includes a review round, and we can update practical details as your plans evolve.'],
// ]

// export default function HomePage() {
//   const [menu, setMenu] = useState(false)
//   const [faq, setFaq] = useState(0)
//   return <main className="studio">
//     <header className="absolute inset-x-0 top-0 z-30 border-b border-white/15 text-white">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8"><Brand light/>
//         <nav className="hidden items-center gap-8 md:flex">{['Designs','How it works','Pricing','FAQ'].map(x => <a className="text-xs uppercase tracking-[.16em] text-white/75 hover:text-white" key={x} href={`#${x.toLowerCase().split(' ').join('-')}`}>{x}</a>)}<Link to="/admin" className="text-xs uppercase tracking-[.16em]">Studio login</Link></nav>
//         <button className="md:hidden" onClick={() => setMenu(!menu)} aria-label="Toggle menu">{menu ? <X/> : <Menu/>}</button>
//       </div>
//       {menu && <div className="mx-4 grid rounded-2xl bg-[#f6f0e7] p-3 text-[#18312b] shadow-xl md:hidden">{['Designs','How it works','Pricing','FAQ'].map(x => <a className="rounded-xl px-4 py-3" key={x} href={`#${x.toLowerCase().split(' ').join('-')}`} onClick={()=>setMenu(false)}>{x}</a>)}<Link className="rounded-xl px-4 py-3" to="/admin">Studio login</Link></div>}
//     </header>

//     <section className="relative min-h-[96svh] overflow-hidden bg-[#173a32] text-white">
//       <div className="absolute right-0 top-0 h-full w-full lg:w-[47%]"><img src="/images/studio-hero.png" alt="Elegant celebration table styled at sunset" className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-[#173a32] via-[#173a32]/15 to-transparent lg:hidden"/></div>
//       <div className="relative mx-auto flex min-h-[96svh] max-w-7xl items-center px-5 pb-16 pt-32 lg:px-8"><div className="max-w-3xl lg:w-[58%]">
//         <p className="mb-7 flex items-center gap-2 text-xs uppercase tracking-[.28em] text-[#d9b276]"><Sparkles size={15}/> Bespoke digital celebrations</p>
//         <h1 className="font-display text-[3.65rem] leading-[.9] tracking-[-.04em] sm:text-7xl lg:text-[6.5rem]">Every Celebration Deserves Its Own Website.</h1>
//         <p className="mt-7 max-w-xl text-base leading-7 text-white/68 sm:text-lg">Beautiful, personal event websites crafted to gather every detail, memory and response in one unforgettable place.</p>
//         <div className="mt-9 flex flex-wrap gap-3"><a href="#designs" className="button-gold">Explore designs <ArrowRight size={16}/></a><a href="#contact" className="button-ghost">Start your website</a></div>
//       </div></div>
//       <div className="absolute bottom-6 right-7 hidden max-w-[260px] border-l border-white/40 pl-5 text-xs leading-5 text-white/60 lg:block">From intimate ceremonies to grand celebrations—made beautifully yours.</div>
//     </section>

//     <section className="px-5 py-20 sm:py-28"><div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.7fr_1.3fr]">
//       <p className="eyebrow">A website as individual as your day</p><div><h2 className="section-title">Not just an invitation.<br/>A home for your celebration.</h2><p className="mt-7 max-w-2xl text-lg leading-8 text-black/55">Mohur Studio pairs thoughtful storytelling with refined digital design. Guests can discover your story, explore every ceremony, find the venue and respond—all through one elegant link.</p></div>
//     </div></section>

//     <section id="designs" className="bg-[#ece4d8] px-5 py-20 sm:py-28"><div className="mx-auto max-w-7xl">
//       <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">The signature collection</p><h2 className="section-title mt-4">Nine stories.<br/>Nine distinct worlds.</h2></div><p className="max-w-sm text-sm leading-6 text-black/50">From sacred ceremonies to faraway weekends and live stages—every design has its own typography, rhythm and character.</p></div>
//       <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{demoEvents.map((event, i) => <Link to={`/event/${event.slug}`} key={event.id} className="template-card group relative overflow-hidden rounded-[1.5rem]">
//         <img src={event.heroImage || event.gallery[i % event.gallery.length]} className="h-[24rem] w-full object-cover transition duration-700 group-hover:scale-105" alt=""/><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"/>
//         <div className="absolute inset-x-0 bottom-0 p-7 text-white"><p className="text-[10px] uppercase tracking-[.24em] text-white/65">Design 0{i + 1} · {categoryNames[event.category]}</p><div className="mt-2 flex items-end justify-between"><h3 className="font-display text-4xl">{event.title}</h3><span className="grid h-10 w-10 place-items-center rounded-full border border-white/40 transition group-hover:bg-white group-hover:text-black"><ArrowRight size={16}/></span></div></div>
//       </Link>)}</div>
//     </div></section>

//     <section id="how-it-works" className="bg-[#16352e] px-5 py-20 text-white sm:py-28"><div className="mx-auto max-w-6xl"><p className="eyebrow text-[#d9b276]">Simple by design</p><h2 className="section-title mt-4">From your story<br/>to their screen.</h2><div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-3">{[
//       ['01','Choose your direction','Select the world that feels most like you. We tailor every detail around your event.'],['02','Share your story','Send us your dates, venues, photographs and wording through one guided process.'],['03','Invite beautifully','Review, publish and share your personal link with every guest in an instant.']
//     ].map(item => <article className="bg-[#16352e] p-8 sm:p-10" key={item[0]}><span className="text-xs text-[#d9b276]">{item[0]}</span><h3 className="mt-14 font-display text-3xl">{item[1]}</h3><p className="mt-4 text-sm leading-6 text-white/55">{item[2]}</p></article>)}</div></div></section>

//     <section className="px-5 py-20 sm:py-28"><div className="mx-auto max-w-6xl"><div className="grid gap-12 lg:grid-cols-2"><div><p className="eyebrow">Details that make a difference</p><h2 className="section-title mt-4">Everything your guests need. Nothing they don’t.</h2></div><div className="grid gap-7 sm:grid-cols-2">{['Mobile-first experience','Beautiful ceremony timelines','Map-ready venue details','Simple guest RSVP','Multilingual content','Custom photo galleries'].map(x=><div className="border-t border-black/15 pt-5" key={x}><Check size={18} className="text-[#a87d48]"/><h3 className="mt-3 font-medium">{x}</h3></div>)}</div></div></div></section>

//     <section id="pricing" className="bg-[#f3eee6] px-5 py-20 sm:py-28"><div className="mx-auto max-w-6xl text-center"><p className="eyebrow">Thoughtful packages</p><h2 className="section-title mt-4">Made for every kind of celebration.</h2><div className="mt-14 grid gap-5 text-left md:grid-cols-3">{[
//       ['The Essential','₹500','A refined single-event website','Personalised design','Event schedule & map','RSVP collection'],
//       ['The Signature','₹1,000','Our complete celebration experience','Everything in Essential','Multi-event timeline','Gallery & multilingual copy'],
//       ['The Heirloom','₹1,500','For stories with every detail considered','Bespoke art direction','Priority design service','Keepsake archive'],
//     ].map((p,i)=><article className={`rounded-3xl p-8 ${i===1?'bg-[#173a32] text-white shadow-xl':'bg-white'}`} key={p[0]}>{i===1&&<span className="rounded-full bg-[#d9b276] px-3 py-1 text-[10px] uppercase tracking-widest text-[#173a32]">Most requested</span>}<h3 className="mt-5 font-display text-3xl">{p[0]}</h3><p className="mt-2 text-3xl">{p[1]}</p><p className={`mt-3 text-sm ${i===1?'text-white/55':'text-black/50'}`}>{p[2]}</p><div className="my-7 h-px bg-current opacity-15"/>{p.slice(3).map(x=><p className="mt-3 flex gap-2 text-sm" key={x}><Check size={16}/>{x}</p>)}<a href="#contact" className={`mt-8 flex justify-center rounded-full border px-5 py-3 text-xs font-bold uppercase tracking-widest ${i===1?'border-white/30':'border-black/20'}`}>Enquire now</a></article>)}</div></div></section>

//     <section className="px-5 py-20 sm:py-28"><div className="mx-auto max-w-6xl"><p className="eyebrow">Kind words</p><div className="mt-10 grid gap-5 md:grid-cols-2">{testimonials.map(t=><blockquote className="rounded-3xl border border-black/10 p-8 sm:p-10" key={t.name}><p className="font-display text-3xl leading-tight">“{t.quote}”</p><footer className="mt-7 text-xs uppercase tracking-widest text-black/45">{t.name}</footer></blockquote>)}</div></div></section>

//     <section id="faq" className="bg-[#ede5da] px-5 py-20 sm:py-28"><div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2"><div><p className="eyebrow">Good to know</p><h2 className="section-title mt-4">A few questions,<br/>beautifully answered.</h2></div><div>{faqs.map((item,i)=><button key={item[0]} className="w-full border-b border-black/15 py-5 text-left" onClick={()=>setFaq(faq===i?-1:i)}><span className="flex items-center justify-between gap-4 font-medium">{item[0]}<ChevronDown size={18} className={`shrink-0 transition ${faq===i?'rotate-180':''}`}/></span>{faq===i&&<span className="mt-4 block max-w-xl text-sm leading-6 text-black/55">{item[1]}</span>}</button>)}</div></div></section>

//     <section id="contact" className="px-5 py-20 sm:py-28"><div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#b76949] px-6 py-16 text-center text-white sm:px-16"><p className="text-xs uppercase tracking-[.28em] text-white/65">Your celebration starts here</p><h2 className="mx-auto mt-5 max-w-3xl font-display text-5xl leading-[.95] sm:text-7xl">Let’s make something your guests will remember.</h2><p className="mx-auto mt-6 max-w-lg text-white/65">Tell us what you’re celebrating, and we’ll help you choose the perfect place to begin.</p><a href="https://wa.me/7253912935?text=Hello%20Mohur%20Studio" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#713822]"><MessageCircle size={17}/> Enquire on WhatsApp</a></div></section>

//     <footer className="bg-[#102a24] px-5 py-12 text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between"><div><Brand light/><p className="mt-5 max-w-sm text-sm leading-6 text-white/45">Bespoke digital homes for life’s most meaningful celebrations.</p></div><div className="text-xs uppercase tracking-widest text-white/45"><Link className="mr-6 hover:text-white" to="/admin">Studio login</Link>© 2026 Mohur Studio · Prototype</div></div></footer>
//   </main>
// }



import { useState } from 'react'
import { ArrowRight, Check, ChevronDown, Menu, MessageCircle, Sparkles, X } from 'lucide-react'
import { Link } from 'react-router'
import { Brand } from '../components/ui/Brand'
import { categoryNames, demoEvents } from '../data/events'

const testimonials = [
  { quote: 'The website felt completely ours—every detail was thoughtful, and our guests kept asking who designed it.', name: 'Demo testimonial · Rhea & Kunal' },
  { quote: 'Our relatives opened it easily on WhatsApp, found every ceremony, and RSVP’d without calling us once.', name: 'Demo testimonial · The Anand family' },
]

const faqs = [
  ['How quickly can our event website be ready?', 'Most signature websites are ready for review within 5–7 working days after we receive your content.'],
  ['Can we use our own photographs and wording?', 'Absolutely. Every design is personalised with your story, photographs, ceremony details, language and family contacts.'],
  ['Will it work well on mobile phones?', 'Yes. Every experience is mobile-first and designed especially for guests opening links from WhatsApp.'],
  ['Can we make changes after publishing?', 'Yes. Your package includes a review round, and we can update practical details as your plans evolve.'],
]

export default function HomePage() {
  const [menu, setMenu] = useState(false)
  const [faq, setFaq] = useState(0)

  return (
    <main className="studio">
      <header className="absolute inset-x-0 top-0 z-30 border-b border-white/15 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Brand light />
          <nav className="hidden items-center gap-8 md:flex">
            {['Designs', 'How it works', 'Pricing', 'FAQ'].map(x => (
              <a className="text-xs uppercase tracking-[.16em] text-white/75 hover:text-white" key={x} href={`#${x.toLowerCase().split(' ').join('-')}`}>{x}</a>
            ))}
            <Link to="/admin" className="text-xs uppercase tracking-[.16em]">Studio login</Link>
          </nav>
          <button className="md:hidden" onClick={() => setMenu(!menu)} aria-label="Toggle menu">
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        {menu && (
          <div className="mx-4 grid rounded-2xl bg-[#f6f0e7] p-3 text-[#18312b] shadow-xl md:hidden">
            {['Designs', 'How it works', 'Pricing', 'FAQ'].map(x => (
              <a className="rounded-xl px-4 py-3" key={x} href={`#${x.toLowerCase().split(' ').join('-')}`} onClick={() => setMenu(false)}>{x}</a>
            ))}
            <Link className="rounded-xl px-4 py-3" to="/admin">Studio login</Link>
          </div>
        )}
      </header>

      <section className="relative min-h-[96svh] overflow-hidden bg-[#173a32] text-white">
        <div className="absolute right-0 top-0 h-full w-full lg:w-[47%]">
          <img src="/images/studio-hero.png" alt="Elegant celebration table styled at sunset" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#173a32] via-[#173a32]/15 to-transparent lg:hidden" />
        </div>
        <div className="relative mx-auto flex min-h-[96svh] max-w-7xl items-center px-5 pb-16 pt-32 lg:px-8">
          <div className="max-w-3xl lg:w-[58%]">
            <p className="mb-7 flex items-center gap-2 text-xs uppercase tracking-[.28em] text-[#d9b276]"><Sparkles size={15} /> Bespoke digital celebrations</p>
            <h1 className="font-display text-[3.65rem] leading-[.9] tracking-[-.04em] sm:text-7xl lg:text-[6.3rem]">Every Celebration Deserves Its Own Website.</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/68 sm:text-lg">Beautiful, personal event websites crafted to gather every detail, memory and response in one unforgettable place.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#designs" className="button-gold">Explore designs <ArrowRight size={16} /></a>
              <a href="#contact" className="button-ghost">Start your website</a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-6 right-7 hidden max-w-[260px] border-l border-white/40 pl-5 text-xs leading-5 text-white/60 lg:block">From intimate ceremonies to grand celebrations—made beautifully yours.</div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <p className="eyebrow">A website as individual as your day</p>
          <div>
            <h2 className="section-title">Not just an invitation.<br />A home for your celebration.</h2>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-black/55">Mohur Studio pairs thoughtful storytelling with refined digital design. Guests can discover your story, explore every ceremony, find the venue and respond—all through one elegant link.</p>
          </div>
        </div>
      </section>

      <section id="designs" className="bg-[#ece4d8] px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">The signature collection</p>
              <h2 className="section-title mt-4">Nine stories.<br />Nine distinct worlds.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-black/50">From sacred ceremonies to faraway weekends and live stages—every design has its own typography, rhythm and character.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {demoEvents.map((event, i) => (
              <Link to={`/event/${event.slug}`} key={event.id} className="template-card group relative overflow-hidden rounded-[1.5rem]">
                <img src={event.heroImage || event.gallery[i % event.gallery.length]} className="h-[24rem] w-full object-cover transition duration-700 group-hover:scale-105" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                  <p className="text-[10px] uppercase tracking-[.24em] text-white/65">Design 0{i + 1} · {categoryNames[event.category]}</p>
                  <div className="mt-2 flex items-end justify-between">
                    <h3 className="font-display text-4xl">{event.title}</h3>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-white/40 transition group-hover:bg-white group-hover:text-black"><ArrowRight size={16} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-[#16352e] px-5 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow text-[#d9b276]">Simple by design</p>
          <h2 className="section-title mt-4">From your story<br />to their screen.</h2>
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-white/15 md:grid-cols-3">
            {[
              ['01', 'Choose your direction', 'Select the world that feels most like you. We tailor every detail around your event.'],
              ['02', 'Share your story', 'Send us your dates, venues, photographs and wording through one guided process.'],
              ['03', 'Invite beautifully', 'Review, publish and share your personal link with every guest in an instant.']
            ].map(item => (
              <article className="bg-[#16352e] p-8 sm:p-10" key={item[0]}>
                <span className="text-xs text-[#d9b276]">{item[0]}</span>
                <h3 className="mt-14 font-display text-3xl">{item[1]}</h3>
                <p className="mt-4 text-sm leading-6 text-white/55">{item[2]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow">Details that make a difference</p>
              <h2 className="section-title mt-4">Everything your guests need. Nothing they don’t.</h2>
            </div>
            <div className="grid gap-7 sm:grid-cols-2">
              {['Mobile-first experience', 'Beautiful ceremony timelines', 'Map-ready venue details', 'Simple guest RSVP', 'Multilingual content', 'Custom photo galleries'].map(x => (
                <div className="border-t border-black/15 pt-5" key={x}>
                  <Check size={18} className="text-[#a87d48]" />
                  <h3 className="mt-3 font-medium">{x}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="bg-[#f3eee6] px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl text-center">
          <p className="eyebrow">Thoughtful packages</p>
          <h2 className="section-title mt-4">Made for every kind of celebration.</h2>

          <div className="mt-14 grid gap-5 text-left md:grid-cols-3">
            {[
              ['The Essential', '₹500', 'A refined single-event website', 'Personalised design', 'Event schedule & map', 'RSVP collection'],
              ['The Signature', '₹1,000', 'Our complete celebration experience', 'Everything in Essential', 'Multi-event timeline', 'Gallery & multilingual copy'],
              ['The Heirloom', '₹1,500', 'For stories with every detail considered', 'Bespoke art direction', 'Priority design service', 'Keepsake archive'],
            ].map((p, i) => (
              <article
                className={`rounded-3xl p-8 ${i === 1 ? 'bg-[#173a32] text-white shadow-xl' : 'bg-white'}`}
                key={p[0]}
              >
                {i === 1 && (
                  <span className="rounded-full bg-[#d9b276] px-3 py-1 text-[10px] uppercase tracking-widest text-[#173a32]">
                    Most requested
                  </span>
                )}

                {i === 2 && (
                  <span className="rounded-full bg-[#f3eee6] px-3 py-1 text-[10px] uppercase tracking-widest text-[#8b6b42]">
                    Coming Soon
                  </span>
                )}

                <h3 className="mt-5 font-display text-3xl">{p[0]}</h3>
                <p className="mt-2 text-3xl">{p[1]}</p>
                <p className={`mt-3 text-sm ${i === 1 ? 'text-white/55' : 'text-black/50'}`}>{p[2]}</p>

                <div className="my-7 h-px bg-current opacity-15" />

                {p.slice(3).map(x => (
                  <p className="mt-3 flex gap-2 text-sm" key={x}>
                    <Check size={16} />
                    {x}
                  </p>
                ))}

                <a
                  href="#contact"
                  className={`mt-8 flex justify-center rounded-full border px-5 py-3 text-xs font-bold uppercase tracking-widest ${i === 1 ? 'border-white/30' : 'border-black/20'}`}
                >
                  Enquire now
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Kind words</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {testimonials.map(t => (
              <blockquote className="rounded-3xl border border-black/10 p-8 sm:p-10" key={t.name}>
                <p className="font-display text-3xl leading-tight">“{t.quote}”</p>
                <footer className="mt-7 text-xs uppercase tracking-widest text-black/45">{t.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-[#ede5da] px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="section-title mt-4">A few questions,<br />beautifully answered.</h2>
          </div>
          <div>
            {faqs.map((item, i) => (
              <button key={item[0]} className="w-full border-b border-black/15 py-5 text-left" onClick={() => setFaq(faq === i ? -1 : i)}>
                <span className="flex items-center justify-between gap-4 font-medium">
                  {item[0]}
                  <ChevronDown size={18} className={`shrink-0 transition ${faq === i ? 'rotate-180' : ''}`} />
                </span>
                {faq === i && <span className="mt-4 block max-w-xl text-sm leading-6 text-black/55">{item[1]}</span>}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-[#b76949] px-6 py-16 text-center text-white sm:px-16">
          <p className="text-xs uppercase tracking-[.28em] text-white/65">Your celebration starts here</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-display text-5xl leading-[.95] sm:text-7xl">Let’s make something your guests will remember.</h2>
          <p className="mx-auto mt-6 max-w-lg text-white/65">Tell us what you’re celebrating, and we’ll help you choose the perfect place to begin.</p>
          <a href="https://wa.me/7253912935?text=Hello%20Mohur%20Studio" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-xs font-bold uppercase tracking-widest text-[#713822]">
            <MessageCircle size={17} /> Enquire on WhatsApp
          </a>
        </div>
      </section>

      <footer className="bg-[#102a24] px-5 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Brand light />
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/45">Bespoke digital homes for life’s most meaningful celebrations.</p>
          </div>
          <div className="text-xs uppercase tracking-widest text-white/45">
            <Link className="mr-6 hover:text-white" to="/admin">Studio login</Link>
            © 2026 Mohur Studio · Prototype
          </div>
        </div>
      </footer>
    </main>
  )
}
