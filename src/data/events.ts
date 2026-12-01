import type { EventRecord, EventTheme } from './types'

const images = {
  wedding: [
    '/images/Hindu-1.jpg',
    'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=82',
  ],
  home: [
    'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=82',
  ],
  birthday: [
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=82',
  ],
  travel: [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=82',
  ],
  stage: [
    'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1400&q=82',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=82',
    'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=1200&q=82',
  ],
}

const ceremony = (id: string, name: string, date: string, time: string, description: string) => ({ id, name, date, time, description })
const eventDefaults = {
  endDate: '',
  archiveDate: '',
  heroPosition: 'center' as const,
  gallerySettings: { autoScroll: false, speed: 'medium' as const, pauseOnHover: true, manualScroll: true },
  wrapUp: { enabled: false, headline: 'Thank you for being part of our story', thankYouMessage: 'Your presence made this celebration more meaningful than words can say.', finalGallery: [], aftermovieUrl: '', highlights: [] },
  ticketing: { enabled: false as const },
}

export const themes: Record<EventRecord['category'], EventTheme> = {
  hindu: { id: 'hindu', eyebrow: 'शुभ विवाह', primary: '#751d27', accent: '#c59a4a', surface: '#fbf3e5', ink: '#321417', font: 'Inter, sans-serif', display: 'Cormorant Garamond, serif', motif: '✦', invitationTitle: 'Together with their families' },
  muslim: { id: 'muslim', eyebrow: 'بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ', primary: '#0b5445', accent: '#c6a15b', surface: '#f7f3e9', ink: '#15382f', font: 'Inter, sans-serif', display: 'Cormorant Garamond, serif', motif: '☾', invitationTitle: 'Request the honour of your presence' },
  sikh: { id: 'sikh', eyebrow: 'ੴ ਸਤਿਗੁਰ ਪ੍ਰਸਾਦਿ', primary: '#6f5543', accent: '#bd914c', surface: '#f7f0e4', ink: '#382b24', font: 'Inter, sans-serif', display: 'DM Serif Display, serif', motif: '❋', invitationTitle: 'With the blessings of Waheguru' },
  christian: { id: 'christian', eyebrow: 'THE WEDDING OF', primary: '#8f6266', accent: '#c5a36a', surface: '#fdf9f5', ink: '#3d3331', font: 'Inter, sans-serif', display: 'Bodoni Moda, serif', motif: '❦', invitationTitle: 'A celebration of faith, hope & love' },
  housewarming: { id: 'housewarming', eyebrow: 'शुभ गृह प्रवेश', primary: '#b45e2c', accent: '#d39b39', surface: '#fff7e8', ink: '#4d2c1c', font: 'Inter, sans-serif', display: 'Lora, serif', motif: '⌂', invitationTitle: 'A new door opens, a new chapter begins' },
  birthday: { id: 'birthday', eyebrow: 'A VERY SPECIAL DAY', primary: '#5f4aaa', accent: '#f17473', surface: '#fffaf1', ink: '#25213d', font: 'Inter, sans-serif', display: 'Fraunces, serif', motif: '✷', invitationTitle: 'Cake, confetti & a whole lot of fun' },
  party: { id: 'party', eyebrow: 'ONE NIGHT. ALL YOURS.', primary: '#17132f', accent: '#ff866f', surface: '#f5f1ff', ink: '#242039', font: 'Inter, sans-serif', display: 'Fraunces, serif', motif: '◇', invitationTitle: 'Turn the music up and the ordinary off' },
  travel: { id: 'travel', eyebrow: 'THE JOURNEY BEGINS', primary: '#164b5b', accent: '#e2a75d', surface: '#eef1e9', ink: '#19383d', font: 'Inter, sans-serif', display: 'DM Serif Display, serif', motif: '↟', invitationTitle: 'A few days away. A lifetime of stories.' },
  stage: { id: 'stage', eyebrow: 'LIVE · ONE NIGHT ONLY', primary: '#171717', accent: '#e84c32', surface: '#f1eee8', ink: '#201e1b', font: 'Inter, sans-serif', display: 'Bodoni Moda, serif', motif: '●', invitationTitle: 'The lights go down. The story comes alive.' },
}

export const demoEvents: EventRecord[] = [
  {
    ...eventDefaults, heroImage: images.wedding[0],
    id: 'evt-hindu', slug: 'rahul-weds-priya', title: 'Rahul & Priya', category: 'hindu', design: 'hindu', status: 'published',
    names: 'Rahul & Priya', description: 'Two hearts, two families, and a lifetime of joy. We invite you to celebrate our union with music, colour and cherished traditions.',
    date: '2027-02-18', time: '7:00 PM', venue: 'The Leela Palace', address: 'Diplomatic Enclave, New Delhi', mapUrl: 'https://maps.google.com/?q=The+Leela+Palace+New+Delhi', contact: '+91 987xx xxx10', language: 'English / Hindi', publishDate: '2026-01-01', expiryDate: '2027-03-18',
    quote: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ', gallery: images.wedding,
    ceremonies: [ceremony('h1','Haldi','2027-02-16','10:00 AM','Sunshine, marigolds and joyful blessings'), ceremony('h2','Sangeet','2027-02-17','7:00 PM','An evening of music and dance'), ceremony('h3','Wedding','2027-02-18','7:00 PM','Baraat followed by pheras and dinner')],
  },
  {
    ...eventDefaults, heroImage: images.wedding[2],
    id: 'evt-muslim', slug: 'ahmed-weds-ayesha', title: 'Ahmed & Ayesha', category: 'muslim', design: 'muslim', status: 'published',
    names: 'Ahmed & Ayesha', description: 'With gratitude to the Almighty, our families joyfully invite you to witness our Nikah and share in the blessings of our new beginning.',
    date: '2027-04-10', time: '5:30 PM', venue: 'ITC Grand Central', address: 'Parel, Mumbai, Maharashtra', mapUrl: 'https://maps.google.com/?q=ITC+Grand+Central+Mumbai', contact: '+91 982xx xxx23', language: 'English / اردو', publishDate: '2026-01-01', expiryDate: '2027-05-10',
    quote: 'And We created you in pairs — Quran 78:8', gallery: images.wedding.slice().reverse(),
    ceremonies: [ceremony('m1','Nikah','2027-04-10','5:30 PM','The sacred ceremony followed by dinner'), ceremony('m2','Walima','2027-04-11','7:30 PM','A celebration hosted by the groom’s family')],
  },
  {
    ...eventDefaults, heroImage: images.wedding[1],
    id: 'evt-sikh', slug: 'aman-anand-karaj', title: 'Aman & Simran', category: 'sikh', design: 'sikh', status: 'published',
    names: 'Aman & Simran', description: 'Our families request the pleasure of your company as we begin our journey together with the blessings of the Guru Granth Sahib Ji.',
    date: '2027-03-06', time: '9:00 AM', venue: 'The Grand Bhagwati', address: 'S G Highway, Ahmedabad, Gujarat', mapUrl: 'https://maps.google.com/?q=The+Grand+Bhagwati+Ahmedabad', contact: '+91 998xx xxx56', language: 'English / ਪੰਜਾਬੀ', publishDate: '2026-01-01', expiryDate: '2027-04-06',
    quote: 'ਧਨੁ ਪਿਰੁ ਏਹਿ ਨ ਆਖੀਅਨਿ ਬਹਨਿ ਇਕਠੇ ਹੋਇ', gallery: [images.wedding[1], images.wedding[0], images.wedding[2]],
    ceremonies: [ceremony('s1','Maiyan','2027-03-04','11:00 AM','A joyful family celebration'), ceremony('s2','Jaggo','2027-03-05','7:00 PM','Music, dancing and Punjabi traditions'), ceremony('s3','Anand Karaj','2027-03-06','9:00 AM','Milni followed by the sacred ceremony')],
  },
  {
    ...eventDefaults, heroImage: images.wedding[0],
    id: 'evt-christian', slug: 'john-weds-sarah', title: 'John & Sarah', category: 'christian', design: 'christian', status: 'published',
    names: 'John & Sarah', description: 'Together with our families, we invite you to join us as we exchange vows and begin our greatest adventure.',
    date: '2027-05-22', time: '3:00 PM', venue: 'St. Thomas Cathedral', address: 'Fort, Mumbai, Maharashtra', mapUrl: 'https://maps.google.com/?q=St+Thomas+Cathedral+Mumbai', contact: '+91 989xx xxx89', language: 'English', publishDate: '2026-01-01', expiryDate: '2027-06-22',
    quote: 'Love never fails — 1 Corinthians 13:8', gallery: images.wedding,
    ceremonies: [ceremony('c1','Church Ceremony','2027-05-22','3:00 PM','Vows and blessings at St. Thomas Cathedral'), ceremony('c2','Reception','2027-05-22','6:30 PM','Dinner and dancing at The Chambers')],
  },
  {
    ...eventDefaults, heroImage: images.home[0],
    id: 'evt-home', slug: 'new-home-celebration', title: 'The Mehta Family', category: 'housewarming', design: 'housewarming', status: 'published',
    names: 'The Mehta Family', description: 'A house becomes a home with the warmth of family and friends. Please bless our new beginning with your presence.',
    date: '2027-01-24', time: '8:30 AM', venue: 'Aarambh', address: '18 Palm Grove, Whitefield, Bengaluru', mapUrl: 'https://maps.google.com/?q=Whitefield+Bengaluru', contact: '+91 984xx xxx10', language: 'English / Hindi', publishDate: '2026-01-01', expiryDate: '2027-02-24',
    quote: 'May this home be filled with light, laughter and love.', gallery: images.home,
    ceremonies: [ceremony('g1','Ganesh Puja','2027-01-24','8:30 AM','An auspicious beginning'), ceremony('g2','Havan','2027-01-24','10:00 AM','Sacred fire ceremony'), ceremony('g3','Lunch','2027-01-24','12:30 PM','A celebratory meal with family and friends')],
  },
  {
    ...eventDefaults, heroImage: images.birthday[0],
    id: 'evt-birthday', slug: 'aarav-birthday', title: 'Aarav Turns 7!', category: 'birthday', design: 'birthday', status: 'published',
    names: 'Aarav', description: 'Seven trips around the sun calls for a spectacular celebration. Join us for games, cake and a little bit of magic!',
    date: '2027-08-14', time: '4:00 PM', venue: 'The Playhouse', address: 'Indiranagar, Bengaluru', mapUrl: 'https://maps.google.com/?q=Indiranagar+Bengaluru', contact: '+91 990xx xxx32', language: 'English', publishDate: '2026-01-01', expiryDate: '2027-09-14',
    quote: 'Chapter seven is going to be the best one yet.', gallery: images.birthday,
    ceremonies: [ceremony('b1','Welcome & Games','2027-08-14','4:00 PM','Adventure games and creative play'), ceremony('b2','Cake Time','2027-08-14','5:30 PM','Make a wish!'), ceremony('b3','Dinner','2027-08-14','6:00 PM','Little bites and grown-up favourites')],
  },
  {
    ...eventDefaults, heroImage: '/images/party-rooftop.png',
    gallerySettings: { autoScroll: true, speed: 'medium', pauseOnHover: true, manualScroll: true },
    wrapUp: { enabled: true, headline: 'What a night that was.', thankYouMessage: 'Thank you for bringing your energy, your stories and your best moves to the rooftop.', finalGallery: ['/images/party-rooftop.png', ...images.birthday.slice(0, 2)], aftermovieUrl: '', highlights: ['Sunset drinks above the city', 'A dance floor that never slowed down', 'One unforgettable midnight toast'] },
    id: 'evt-party', slug: 'midnight-on-the-roof', title: 'Midnight on the Roof', category: 'party', design: 'party', status: 'published',
    names: 'Midnight Social', description: 'A private rooftop gathering shaped by good music, city lights and the people who make every year worth celebrating.',
    date: '2027-09-18', endDate: '2027-09-18', time: '8:00 PM', venue: 'The Terrace', address: 'Bandra West, Mumbai', mapUrl: 'https://maps.google.com/?q=Bandra+West+Mumbai', contact: '+91 987xx xxx20', language: 'English', publishDate: '2026-01-01', expiryDate: '2027-10-18', archiveDate: '2027-10-18',
    quote: 'Dress sharp. Stay late.', gallery: ['/images/party-rooftop.png', ...images.birthday, images.stage[1]],
    ceremonies: [ceremony('p1','Doors & Sundowners','2027-09-18','8:00 PM','Arrivals, cocktails and skyline views'), ceremony('p2','DJ Set','2027-09-18','9:30 PM','Disco, house and late-night favourites'), ceremony('p3','Midnight Moment','2027-09-18','12:00 AM','A toast under the city lights')],
  },
  {
    ...eventDefaults, heroImage: images.travel[0],
    gallerySettings: { autoScroll: true, speed: 'slow', pauseOnHover: true, manualScroll: true },
    id: 'evt-travel', slug: 'himalayan-weekend', title: 'The Himalayan Weekend', category: 'travel', design: 'travel', status: 'published',
    names: 'Into the Wild', description: 'Trade the city for mountain air. Three days of forest trails, fireside conversations and unhurried mornings in the Himalayas.',
    date: '2027-10-08', endDate: '2027-10-10', time: '6:00 AM', venue: 'Cedar Basecamp', address: 'Old Manali, Himachal Pradesh', mapUrl: 'https://maps.google.com/?q=Old+Manali', contact: '+91 981xx xxx18', language: 'English', publishDate: '2026-01-01', expiryDate: '2027-11-10', archiveDate: '2027-11-10',
    quote: 'Meet at Chandigarh Railway Station · Pack light, layer well.', gallery: images.travel,
    ceremonies: [ceremony('t1','Meet & Depart','2027-10-08','6:00 AM','Group departure from Chandigarh'), ceremony('t2','Ridge Trail','2027-10-09','7:30 AM','Guided hike and picnic lunch'), ceremony('t3','Slow Sunday','2027-10-10','9:00 AM','Breakfast, local market and return journey')],
  },
  {
    ...eventDefaults, heroImage: images.stage[0],
    gallerySettings: { autoScroll: true, speed: 'fast', pauseOnHover: true, manualScroll: false },
    id: 'evt-stage', slug: 'after-dark-live', title: 'After Dark Live', category: 'stage', design: 'stage', status: 'published',
    names: 'After Dark', description: 'An immersive evening of live music, spoken word and contemporary movement featuring an electric new generation of performers.',
    date: '2027-11-20', endDate: '2027-11-20', time: '7:30 PM', venue: 'The Royal Opera House', address: 'Charni Road, Mumbai', mapUrl: 'https://maps.google.com/?q=Royal+Opera+House+Mumbai', contact: '+91 992xx xxx40', language: 'English', publishDate: '2026-01-01', expiryDate: '2027-12-20', archiveDate: '2027-12-20',
    quote: 'Featuring The June Collective · Mira Sen · Eastbound', gallery: images.stage,
    ceremonies: [ceremony('l1','House Opens','2027-11-20','6:45 PM','Doors, foyer installations and refreshments'), ceremony('l2','Act One','2027-11-20','7:30 PM','Movement and spoken word'), ceremony('l3','After Dark Live','2027-11-20','8:30 PM','A full-band headline performance')],
  },
]

export const categoryNames: Record<EventRecord['category'], string> = {
  hindu: 'Hindu Wedding', muslim: 'Muslim Wedding', sikh: 'Sikh Wedding',
  christian: 'Christian Wedding', housewarming: 'Housewarming', birthday: 'Birthday',
  party: 'Party Events', travel: 'Trips & Travel', stage: 'Stage Shows & Live',
}
