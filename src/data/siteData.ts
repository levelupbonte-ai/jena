export interface HomeServiceItem {
  id: string;
  number: string;
  title: string;
  tags: string[];
  linkedServiceNumber: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  year: string;
  image: string;
  artist: string;
  placement: string;
  duration: string;
  summary: string;
  concept: string;
  technique: string;
  details: string[];
  aftercareNote: string;
}

export interface AgencyServiceItem {
  number: string;
  title: string;
  description: string;
  capabilities: string[];
  process: string[];
  typicalRate: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  monogram: string;
  discipline: string;
  variant: 'arch' | 'grid' | 'orbit' | 'prism';
  photo?: string;
}

export interface EditorialLookbookItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  location: string;
  image: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export const HOME_SERVICES: HomeServiceItem[] = [
  {
    id: 'fine-line',
    number: '(01)',
    title: 'Fine Line',
    tags: ['Single Needle', 'Botanical', 'Minimalism'],
    linkedServiceNumber: '01',
  },
  {
    id: 'micro-realism',
    number: '(02)',
    title: 'Micro-Realism',
    tags: ['Portraits', 'Sculpture', 'Chiaroscuro'],
    linkedServiceNumber: '02',
  },
  {
    id: 'blackwork',
    number: '(03)',
    title: 'Blackwork',
    tags: ['Engraving', 'Sacred Geometry', 'High Contrast'],
    linkedServiceNumber: '03',
  },
  {
    id: 'ornamental',
    number: '(04)',
    title: 'Ornamental',
    tags: ['Architecture', 'Body Flow', 'One-of-One'],
    linkedServiceNumber: '04',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '1',
    number: '01',
    title: 'Eagle & Thorns',
    category: 'Blackwork',
    year: '2026',
    image: '/assets/aistudio/image_84cc6e61.png',
    artist: 'Jenna',
    placement: 'Shoulder & Forearm',
    duration: '6 hrs · 1 session',
    summary:
      'A bold swooping blackwork eagle draped over the deltoid, balanced with a sharp crown-of-thorns wrap around the forearm for effortless movement.',
    concept:
      'Pair timeless blackwork wings with crisp negative space and razor-sharp thorn geometry so the sleeve reads strong in motion and stillness alike.',
    technique:
      'Saturated black feather packing blended into soft pepper-shaded gradients, finished with clean single-pass linework across the forearm.',
    details: [
      'Custom shoulder-to-forearm silhouette mapping',
      '100% vegan carbon-black ink & single-use cartridges',
      'One-of-one original drawing retired after your session',
      'Complimentary touch-up included within 60 days',
    ],
    aftercareNote: 'Breathable second-skin wrap for 72 hours, followed by gentle fragrance-free moisturizing.',
  },
  {
    id: '2',
    number: '02',
    title: 'Sun Goddess Backpiece',
    category: 'Fine Line',
    year: '2026',
    image: '/assets/aistudio/image_e3f9402e.png',
    artist: 'Jenna',
    placement: 'Full Back',
    duration: '7 hrs · Session 1 Linework',
    summary:
      'An expansive full-back original featuring a serene crowned goddess framed by radiant petals, drifting clouds, and twin lightning bolts.',
    concept:
      'Design a full-back centerpiece that flows naturally from shoulder blade to waist without ever feeling heavy, blending mythic energy with airy linework.',
    technique:
      'Precision liner work laid in one focused San Diego session to lock in symmetrical flow and balanced open skin before future shading.',
    details: [
      'Full-back custom stencil tailored standing & in motion',
      'Fresh single-use fine-line & bold liner cartridges',
      'Exclusive one-of-one artwork never repeated',
      'Private full-day suite session with Jenna',
    ],
    aftercareNote: 'Cleanse gently twice daily with unscented soap and apply a thin layer of botanical balm.',
  },
  {
    id: '3',
    number: '03',
    title: 'Linework In Motion',
    category: 'Fine Line',
    year: '2026',
    image: '/assets/aistudio/image_e2a83b1a.png',
    artist: 'Jenna',
    placement: 'Upper & Mid Back',
    duration: '5.5 hrs · Live Session',
    summary:
      'An inside-the-studio look at Jenna building crisp, steady full-back contours—tracing sunburst hair rays and swirling sacred clouds live on skin.',
    concept:
      'Keep every line calm, rhythmic, and intentional so large-scale fine-line compositions heal clean and stay legible across decades.',
    technique:
      'Rotary precision lining with smooth continuous pulls to maintain uniform needle depth across the curve of the shoulder blades.',
    details: [
      'Unrushed private-suite pacing in San Diego',
      '100% vegan black pigment calibrated for crisp healing',
      'Live symmetry checks throughout the session',
      'Personalized healing check-in at 30 days',
    ],
    aftercareNote: 'Avoid tight straps, direct sun, and heavy workouts for the first 10 days.',
  },
  {
    id: '4',
    number: '04',
    title: 'Full-Back Reveal',
    category: 'Ornamental',
    year: '2026',
    image: '/assets/aistudio/image_a67688e7.png',
    artist: 'Jenna',
    placement: 'Full Back',
    duration: '7 hrs · Completed Outline',
    summary:
      'The finished full-back goddess and lightning ornamental layout captured in afternoon San Diego light—bold presence, effortless posture alignment.',
    concept:
      'Anchor the crown at the nape and sweep the twin daggers and bolts down the lower back so the entire piece moves like custom tailored art.',
    technique:
      'Layered ornamental line weights balancing fine facial detail at the upper back with bold rhythmic motifs down the spine.',
    details: [
      'Custom full-torso visual balance & posture fitting',
      'One-of-one signed composition by Jenna',
      'Complimentary botanical aftercare kit included',
      'Multi-session shading roadmap ready when healed',
    ],
    aftercareNote: 'Daily SPF 50+ sun protection recommended once fully healed.',
  },
  {
    id: '5',
    number: '05',
    title: 'Chiaroscuro Bust',
    category: 'Micro-Realism',
    year: '2026',
    image: '/src/assets/images/tattoo_microrealism_sculpture_1796336787914.jpg',
    artist: 'Camille Laurent',
    placement: 'Upper Shoulder Blade',
    duration: '7 hrs · 1 private day',
    summary:
      'A micro-realism interpretation of a classical marble sculpture rendered in velvety shadow washes and natural skin highlights.',
    concept:
      'Translate the stillness and minerality of antique stonework onto the shoulder while preserving negative skin space and delicate drapery.',
    technique:
      'Layered 5-tone greywash blends applied with micro-curved magnums for photographic depth without heavy outline borders.',
    details: [
      'Custom studio lighting study & placement fitting',
      '5-tone archival greywash shading system',
      'Full-day private suite appointment in San Diego',
      'Personalized healing check-ins at Day 15 and Day 45',
    ],
    aftercareNote: 'Apply a thin veil of unscented botanical balm starting on day four.',
  },
  {
    id: '6',
    number: '06',
    title: 'Solar Filigree',
    category: 'Ornamental',
    year: '2025',
    image: '/src/assets/images/tattoo_ornamental_flow_1796336789266.jpg',
    artist: 'Ines Moreau',
    placement: 'Nape & Upper Back',
    duration: '6 hrs · 1 session',
    summary:
      'Haute-couture symmetrical ornamentation inspired by wrought-iron filigree, flowing seamlessly along the collarbone and upper spine.',
    concept:
      'Frame posture and movement with architectural ink lace that feels weightless, centered, and tailored like fine jewelry.',
    technique:
      'Symmetrical linework accented with airy micro-dotwork gradients fading gracefully across the shoulders.',
    details: [
      'Direct silhouette measurements & posture stencil trial',
      'Micro-dotwork gradients & razor-fine linework',
      'Exclusive one-of-one design never repeated',
      'Complimentary botanical aftercare kit included',
    ],
    aftercareNote: 'Avoid tight straps, direct sun, and heavy steam for the first 10 days.',
  },
];

export const EDITORIAL_LOOKBOOK: EditorialLookbookItem[] = [
  {
    id: 'sunlit-ink',
    number: '01',
    title: 'Sunlit Ink',
    subtitle: 'Chest Portrait & Neck Geometry',
    location: 'San Diego, CA',
    image: '/assets/aistudio/image_08b50707.png',
  },
  {
    id: 'coastal-study',
    number: '02',
    title: 'Coastal Study',
    subtitle: 'Full-Body Ink & Canyon Light',
    location: 'Pacific Coast',
    image: '/assets/aistudio/image_849e2450.png',
  },
  {
    id: 'quiet-shadow',
    number: '03',
    title: 'Quiet Shadow',
    subtitle: 'Monochrome & Courtyard Palms',
    location: 'North Park',
    image: '/assets/aistudio/image_ccddc171.png',
  },
  {
    id: 'teal-doorways',
    number: '04',
    title: 'Teal Doorways',
    subtitle: 'San Diego Streets & Espresso',
    location: 'San Diego, CA',
    image: '/assets/aistudio/image_36f288c3.png',
  },
  {
    id: 'water-and-roots',
    number: '05',
    title: 'Water & Roots',
    subtitle: 'Hand Tattoos & Ancient Fig Trees',
    location: 'Balboa Park',
    image: '/assets/aistudio/image_00b4ea42.png',
  },
];

export const AGENCY_SERVICES: AgencyServiceItem[] = [
  {
    number: '01',
    title: 'Fine Line',
    description:
      'Crisp single-needle linework. Botanical pieces, custom script, and effortless minimalism drawn to hold sharp for decades.',
    capabilities: ['Single Needle', 'Botanical', 'Minimalism', 'Custom Script'],
    process: [
      'One-on-one vibe check & placement study tailored to your silhouette',
      'One-of-one original artwork tuned to your skin tone and scale',
      'Relaxed private-suite session using 100% vegan black ink',
    ],
    typicalRate: 'Starting at $250 · Half-Day $550',
  },
  {
    number: '02',
    title: 'Micro-Realism',
    description:
      'Classical sculptures, miniature portraits, and still-life studies rendered in soft shadow washes. Photographic intimacy at refined scale.',
    capabilities: ['Sculpture', 'Portraits', 'Chiaroscuro', '5-Tone Greywash'],
    process: [
      'Reference curation & custom studio contrast lighting study',
      'Live scale and anatomical placement approval before tattooing',
      'Layered greywash application with dedicated healing follow-up',
    ],
    typicalRate: 'Starting at $450 · Full Day $950',
  },
  {
    number: '03',
    title: 'Blackwork & Engraving',
    description:
      'Saturated blacks, woodcut-style cross-hatching, and bold architectural pieces. Radical contrast inspired by master engravers and fine art.',
    capabilities: ['Engraving', 'Dotwork', 'Solid Black', 'Full Sleeves'],
    process: [
      'Project roadmap across 1 to 4 sessions based on piece scale',
      'Full 360° anatomical mapping for natural movement in motion',
      'Structured layering of linework, hatching, and deep black contrast',
    ],
    typicalRate: 'Half-Day $600 · Full Day $1,050',
  },
  {
    number: '04',
    title: 'Ornamental & Flow',
    description:
      'Filigree, sacred symmetry, and architectural curves tailored to the back, sternum, or shoulders like permanent fine jewelry.',
    capabilities: ['Symmetry', 'Filigree', 'Sternum & Back', 'Freehand Flow'],
    process: [
      'Direct body measurements and freehand flow fitted to your silhouette',
      'Standing and in-motion symmetry check before ink touches skin',
      'Millimeter-accurate linework paired with micro-dotwork fades',
    ],
    typicalRate: 'Starting at $350 · Full Day $950',
  },
  {
    number: '05',
    title: 'Custom & Cover-Ups',
    description:
      'Full creative direction for multi-session concepts, artistic cover-ups, or thoughtful reworks of older ink.',
    capabilities: ['Style Consult', 'Cover-Up', 'Large Scale', 'Reworks'],
    process: [
      'In-person placement check or review of your existing tattoo',
      'Bespoke art direction and multi-session game plan',
      'Private sessions inside Quiet Giant, San Diego',
    ],
    typicalRate: 'Custom Quote · Free Style Check',
  },
];

export const ABOUT_STATS: StatItem[] = [
  { value: '2,400+', label: 'Signed Pieces' },
  { value: '08', label: 'Years Inking' },
  { value: '04', label: 'Resident Artists' },
  { value: '100%', label: 'Vegan Ink' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'jenna',
    name: 'Jenna',
    role: 'Founder · Fine Line & Blackwork',
    monogram: 'JN',
    discipline: 'Custom Linework & Blackwork',
    variant: 'arch',
    photo: '/assets/aistudio/image_08b50707.png',
  },
  {
    id: 'camille-laurent',
    name: 'Camille Laurent',
    role: 'Micro-Realism Specialist',
    monogram: 'CL',
    discipline: 'Sculpture & Chiaroscuro',
    variant: 'grid',
  },
  {
    id: 'mateo-silva',
    name: 'Mateo Silva',
    role: 'Blackwork Director',
    monogram: 'MS',
    discipline: 'Engraving & Contrast',
    variant: 'orbit',
  },
  {
    id: 'ines-moreau',
    name: 'Ines Moreau',
    role: 'Ornamental Artist',
    monogram: 'IM',
    discipline: 'Filigree & Body Flow',
    variant: 'prism',
  },
];

export const AGENCY_VALUES: ValueItem[] = [
  {
    title: 'One-of-One',
    description:
      'No design is ever tattooed twice. Every piece is drawn from scratch for your silhouette, movement, and personal style.',
  },
  {
    title: 'Clean Craft',
    description:
      'Fresh single-use cartridges, 100% vegan black ink, and a spotless private setup for every single session.',
  },
  {
    title: 'Timeless',
    description:
      'We design ink that looks iconic on day one and stays sharp and readable years down the road—far beyond passing trends.',
  },
];

export const BUDGET_OPTIONS = [
  { value: '', label: 'Select a budget range' },
  { value: '250-500', label: '$250 - $500 (Small piece)' },
  { value: '500-900', label: '$500 - $900 (Half-day session)' },
  { value: '900-1500', label: '$900 - $1,500 (Full-day session)' },
  { value: '1500+', label: '$1,500+ (Large scale / Multi-session)' },
] as const;

export const STYLE_OPTIONS = [
  { value: '', label: 'Select a style' },
  { value: 'Fine Line', label: 'Fine Line' },
  { value: 'Micro-Realism', label: 'Micro-Realism' },
  { value: 'Blackwork & Engraving', label: 'Blackwork & Engraving' },
  { value: 'Ornamental & Flow', label: 'Ornamental & Flow' },
  { value: 'Custom / Cover-Up', label: 'Custom / Cover-Up' },
] as const;

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Pinterest', href: 'https://pinterest.com' },
  { label: 'TikTok', href: 'https://tiktok.com' },
  { label: 'Studio', href: '/studio' },
] as const;
