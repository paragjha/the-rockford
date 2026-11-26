export interface HeroReel {
  id: string;
  index: string;
  title: string;
  location: string;
  category: string;
  duration: string;
  image: string;
  focalPosition: string;
  caption: string;
}

export interface WorkProject {
  id: string;
  client: string;
  location: string;
  year: string;
  tagline: string;
  quote: string;
  description: string;
  tags: string[];
  heroImage: string;
  secondaryImage: string;
  reelDuration: string;
  metrics: {
    value: string;
    label: string;
  }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  detail: string;
  image: string;
  aspectClass: string;
  pills: string[];
}

export const HERO_REELS: HeroReel[] = [
  {
    id: 'golden-hour',
    index: '01',
    title: 'Aanya & Kabir — Golden Hour First Dance',
    location: 'Udaipur, Rajasthan',
    category: 'Couple First Dance',
    duration: '01:42',
    image: '/images/hero-01.jpg',
    focalPosition: 'center 35%',
    caption: 'Backlit sunset rehearsal before the lakeside sangeet.',
  },
  {
    id: 'palace-sangeet',
    index: '02',
    title: 'Rhea & Arjun — Courtyard Sangeet',
    location: 'Jaipur, Rajasthan',
    category: 'Full Sangeet Direction',
    duration: '02:18',
    image: '/images/hero-02.jpg',
    focalPosition: 'center center',
    caption: 'Candlelit heritage arches, fourteen performances, one continuous flow.',
  },
  {
    id: 'midnight-reception',
    index: '03',
    title: 'Meera & Dev — Midnight Reception',
    location: 'Lake Como, Italy',
    category: 'Bespoke Couple Set',
    duration: '01:55',
    image: '/images/hero-03.jpg',
    focalPosition: 'center 30%',
    caption: 'An intimate, unhurried spotlight routine crafted for two non-dancers.',
  },
  {
    id: 'afterparty-encore',
    index: '04',
    title: 'Tara & Rohan — The Afterparty Encore',
    location: 'Goa, India',
    category: 'Dance Floor Takeover',
    duration: '01:36',
    image: '/images/hero-04.jpg',
    focalPosition: 'center center',
    caption: 'Disco reflections, surprise flash choreography, zero empty seats.',
  },
];

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: 'aanya-kabir',
    client: 'Aanya & Kabir',
    location: 'Taj Lake Palace, Udaipur',
    year: '2026',
    tagline: 'A three-act lakeside sangeet choreographed across three cities.',
    quote:
      'Neither of us had danced since college. By the night of the sangeet, it felt like our favourite memory of the entire wedding.',
    description:
      'We designed fourteen performances spanning parents, cousins, and college friends across London, Mumbai, and Delhi — unified into one tight 48-minute live show with custom audio edits and on-site stage direction.',
    tags: ['couple first dance', 'sangeet direction', 'family medley', 'live stage cues'],
    heroImage: '/images/hero-02.jpg',
    secondaryImage: '/images/hero-01.jpg',
    reelDuration: '02:18',
    metrics: [
      { value: '14', label: 'Choreographed acts' },
      { value: '46', label: 'Family & friends on stage' },
      { value: '3 weeks', label: 'Rehearsal to live show' },
      { value: '100%', label: 'On-cue live execution' },
    ],
  },
  {
    id: 'meera-dev',
    client: 'Meera & Dev',
    location: 'Villa Balbiano, Lake Como',
    year: '2026',
    tagline: 'Minimalist first dance and architectural baraat entry on the lake.',
    quote:
      'Sid stripped away everything cheesy and gave us movement that actually felt like us.',
    description:
      'Built around an acoustic-to-electronic custom track transition, Meera and Dev rehearsed privately over six focused sessions before we flew in to stage the reception reveal and surprise troupe transition.',
    tags: ['first dance', 'custom soundtrack', 'destination travel', 'lighting sync'],
    heroImage: '/images/hero-03.jpg',
    secondaryImage: '/images/service-experience.jpg',
    reelDuration: '01:55',
    metrics: [
      { value: '6', label: 'Private couple sessions' },
      { value: '2 cities', label: 'Remote + on-site prep' },
      { value: '18 days', label: 'From kickoff to reception' },
      { value: '320+', label: 'Guests pulled to the floor' },
    ],
  },
  {
    id: 'tara-rohan',
    client: 'Tara & Rohan',
    location: 'Alila Diwa, South Goa',
    year: '2025',
    tagline: 'Sunset cocktail entry into a midnight disco-ball dance takeover.',
    quote:
      'People still send us clips from that afterparty. The energy never dipped for a single minute.',
    description:
      'From a relaxed golden-hour entrance to a high-voltage afterparty flash routine with our studio performers blended into the guest list, every transition was timed to the DJ set.',
    tags: ['afterparty takeover', 'pro troupe', 'couple entry', 'dj cue sync'],
    heroImage: '/images/hero-04.jpg',
    secondaryImage: '/images/service-sangeet.jpg',
    reelDuration: '01:36',
    metrics: [
      { value: '12', label: 'Studio performers' },
      { value: '3 nights', label: 'Choreographed moments' },
      { value: '4 weeks', label: 'Full creative prep' },
      { value: '04:00', label: 'Dance floor close' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'couple-dance',
    number: '01',
    title: 'Couple First Dance & Entry',
    shortDesc: 'Built around your chemistry, never stiff counts.',
    detail:
      'Whether you have never danced together or grew up on stage, we craft a bespoke couple routine, edit your soundtrack cleanly, and coach posture, timing, and camera angles until it feels effortless.',
    image: '/images/service-couple.jpg',
    aspectClass: 'aspect-[4/5] md:aspect-[544/776]',
    pills: ['Private rehearsals', 'Custom music edit', '2–4 weeks'],
  },
  {
    id: 'sangeet-family',
    number: '02',
    title: 'Sangeet & Family Choreography',
    shortDesc: 'One cohesive show from opening act to finale.',
    detail:
      'We direct parents, siblings, and wedding parties across time zones via structured studio and remote sessions, then travel to your venue to run tech rehearsals and call every lighting and audio cue live.',
    image: '/images/service-sangeet.jpg',
    aspectClass: 'aspect-[4/3] md:aspect-[544/398]',
    pills: ['Full show direction', 'Multi-city prep', 'Live stage cues'],
  },
  {
    id: 'dance-experiences',
    number: '03',
    title: 'Bespoke Dance Experiences',
    shortDesc: 'Editorial performances that turn the room electric.',
    detail:
      'Contemporary ensembles, surprise guest-list flash routines, baraat energy direction, and afterparty takeovers with The Rockford company dancers — tailored to destination venues worldwide.',
    image: '/images/service-experience.jpg',
    aspectClass: 'aspect-square md:aspect-[544/557]',
    pills: ['Company performers', 'Destination travel', 'Custom production'],
  },
];

export const ABOUT_MANIFESTO =
  'A great wedding performance never looks rehearsed. It feels like a scene you never want to cut — honest movement, sharp musicality, and a room completely locked in from the very first bar.';

export const STUDIO_STATS = [
  { value: '120+', label: 'Weddings choreographed' },
  { value: '18', label: 'Cities & destinations' },
  { value: '3–4 wks', label: 'From first session to stage' },
];
