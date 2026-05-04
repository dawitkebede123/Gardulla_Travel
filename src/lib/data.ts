import {
  Compass,
  BedDouble,
  Headphones,
  Leaf,
  type LucideIcon,
} from 'lucide-react'

export type Destination = {
  name: string
  region: string
  image: string
  span?: 'wide' | 'tall' | 'normal'
  blurb: string
}

export const destinations: Destination[] = [
  {
    name: 'Marrakech',
    region: 'Morocco',
    blurb: 'Riads, rose gardens, and the Atlas at sunrise.',
    image:
      'https://images.unsplash.com/photo-1489493512598-d08130f49bea?auto=format&fit=crop&w=1600&q=80',
    span: 'tall',
  },
  {
    name: 'Tuscany',
    region: 'Italy',
    blurb: 'Vineyard estates, truffle hunts, slow Sundays.',
    image:
      'https://images.unsplash.com/photo-1543429776-2782fc8e1acd?auto=format&fit=crop&w=1600&q=80',
    span: 'wide',
  },
  {
    name: 'Kyoto',
    region: 'Japan',
    blurb: 'Tea houses, lantern-lit lanes, ancient temples.',
    image:
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1600&q=80',
  },
  {
    name: 'Patagonia',
    region: 'Chile · Argentina',
    blurb: 'Glaciers, granite spires, and silence that hums.',
    image:
      'https://images.unsplash.com/photo-1531168556467-80aace0d0144?auto=format&fit=crop&w=1600&q=80',
  },
  {
    name: 'Santorini',
    region: 'Greece',
    blurb: 'Whitewashed cliffs above the wine-dark sea.',
    image:
      'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1600&q=80',
  },
  {
    name: 'The Maldives',
    region: 'Indian Ocean',
    blurb: 'Private atolls, glass-floored villas, dawn dives.',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80',
    span: 'wide',
  },
]

export type Tour = {
  title: string
  region: string
  duration: string
  group: string
  priceFrom: string
  description: string
  highlights: string[]
  image: string
}

export const tours: Tour[] = [
  {
    title: 'The Atlas & The Sahara',
    region: 'Morocco',
    duration: '10 days',
    group: 'Up to 8 guests',
    priceFrom: '$8,400',
    description:
      'Begin in a hand-picked Marrakech riad, ascend the High Atlas with a Berber guide, and end beneath a sky of stars in a bespoke desert camp.',
    highlights: [
      'Private rooftop dinner in the Medina',
      'Ait Ben Haddou by lantern light',
      'Sunrise camel walk on the Erg Chebbi',
    ],
    image:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'A Slow Tuscan Autumn',
    region: 'Italy',
    duration: '8 days',
    group: 'Up to 6 guests',
    priceFrom: '$7,200',
    description:
      'Stay on a working estate in Chianti, hunt white truffles with a centuries-old family, and drive a vintage Fiat through cypress-lined hills.',
    highlights: [
      'Private cellar tasting with the vintner',
      'Hands-on pasta lesson in a 14th-century kitchen',
      'Hot-air balloon over the Val d’Orcia',
    ],
    image:
      'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1600&q=80',
  },
  {
    title: 'Kyoto & The Quiet Coast',
    region: 'Japan',
    duration: '12 days',
    group: 'Up to 6 guests',
    priceFrom: '$11,600',
    description:
      'Move from a Kyoto machiya through cedar forests to the Sea of Japan, where a fisherman’s ryokan and a private tea ceremony await.',
    highlights: [
      'Dawn meditation at a working temple',
      'Kaiseki dinner with a Michelin-starred chef',
      'Soba lesson in a 200-year-old farmhouse',
    ],
    image:
      'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80',
  },
]

export type ValueProp = {
  icon: LucideIcon
  title: string
  body: string
}

export const valueProps: ValueProp[] = [
  {
    icon: Compass,
    title: 'Private local guides',
    body: 'Historians, chefs, climbers, calligraphers — chosen for their craft, not their commission.',
  },
  {
    icon: BedDouble,
    title: 'Hand-picked stays',
    body: 'Heritage riads, working estates, design hotels — every one personally inspected by our team.',
  },
  {
    icon: Headphones,
    title: '24/7 concierge',
    body: 'A real human on the other end of every call, in every timezone, for every detail.',
  },
  {
    icon: Leaf,
    title: 'Sustainable by design',
    body: 'Small groups, local supply chains, and a measurable footprint we offset on every trip.',
  },
]

export type Step = {
  number: string
  title: string
  body: string
}

export const steps: Step[] = [
  {
    number: '01',
    title: 'Consult',
    body: 'A thirty-minute call with a travel designer to learn what moves you — pace, palate, and the things you’d rather skip.',
  },
  {
    number: '02',
    title: 'Curate',
    body: 'Within a week we deliver an illustrated proposal: route, residences, restaurants, and the small surprises along the way.',
  },
  {
    number: '03',
    title: 'Voyage',
    body: 'You pack. We handle every transfer, table, and threshold — and remain a phone call away the entire journey.',
  },
]

export type Testimonial = {
  quote: string
  name: string
  trip: string
  avatar: string
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Gardulla read between the lines of everything we asked for. The dinner they arranged on a fishing boat off Amalfi will stay with us forever.',
    name: 'Helena & James Whitcomb',
    trip: 'Amalfi Coast · 2025',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
  {
    quote:
      'Five family trips with five different operators — none compare. Our guide in Kyoto became a friend, and the itinerary breathed.',
    name: 'Anand Krishnan',
    trip: 'Japan in autumn · 2024',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    quote:
      'They thought of things we didn’t know to ask for. The level of care between bookings, on the trip, and after we returned is rare.',
    name: 'Marisol Vega',
    trip: 'Patagonia traverse · 2025',
    avatar:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
  },
]

export type JournalEntry = {
  category: string
  title: string
  excerpt: string
  readTime: string
  image: string
}

export const journal: JournalEntry[] = [
  {
    category: 'Field Notes',
    title: 'The case for travelling slower in 2026',
    excerpt:
      'Why three weeks in one valley will outlast three countries in seven days — and how to plan for it.',
    readTime: '6 min read',
    image:
      'https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Guide',
    title: 'A private map of Lisbon’s old taverns',
    excerpt:
      'Twelve rooms, three generations of fado, and the only ginja worth crossing the Tagus for.',
    readTime: '9 min read',
    image:
      'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Conversation',
    title: 'Inside a 400-year-old Tuscan estate',
    excerpt:
      'The Marchesa Anna-Maria on truffle dogs, family vintages, and why she still answers every guest letter.',
    readTime: '12 min read',
    image:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
  },
]

export type Stat = {
  value: number
  suffix: string
  label: string
}

export const stats: Stat[] = [
  { value: 120, suffix: '+', label: 'destinations curated' },
  { value: 15, suffix: ' yrs', label: 'crafting journeys' },
  { value: 98, suffix: '%', label: 'of guests return' },
  { value: 4.9, suffix: '★', label: 'average review' },
]

export const navLinks = [
  { label: 'Destinations', href: '#destinations' },
  { label: 'Journeys', href: '#journeys' },
  { label: 'About', href: '#why' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
]

export const pressLogos = [
  'Condé Nast Traveler',
  'Travel + Leisure',
  'AFAR',
  'Forbes',
  'Robb Report',
]
