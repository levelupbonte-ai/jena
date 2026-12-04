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
    title: 'Botanical Eclipse',
    category: 'Fine Line',
    year: '2026',
    image: '/src/assets/images/tattoo_fineline_botanical_1796336787238.jpg',
    artist: 'Jenna',
    placement: 'Outer Forearm',
    duration: '4.5 hrs · 1 session',
    summary:
      'An airy botanical composition anchored by a micro-stippled lunar eclipse, custom-drawn to trace the natural contour of the forearm.',
    concept:
      'Capture the quiet delicacy of vintage botanical plates without overcrowding the skin, balancing deep black eclipse weight with weightless fern fronds.',
    technique:
      'Executed exclusively with precision 1RL and 3RL single needles using graduated carbon greywash dilutions for crisp, luminous aging.',
    details: [
      'Sterile single-use 1RL & 3RL precision needles',
      'Vegan carbon-black inks certified to EU REACH standards',
      'One-of-one original drawing retired after your session',
      'Complimentary touch-up included within 60 days',
    ],
    aftercareNote: 'Breathable dermal second-skin wrap for 72 hours, followed by gentle fragrance-free moisturizing.',
  },
  {
    id: '2',
    number: '02',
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
      'Custom studio lighting study & anatomical stencil fitting',
      '5-tone archival greywash shading system',
      'Full-day private suite appointment in San Diego',
      'Personalized healing check-ins at Day 15 and Day 45',
    ],
    aftercareNote: 'Apply a thin veil of unscented botanical balm starting on day four.',
  },
  {
    id: '3',
    number: '03',
    title: 'Medici Engraving',
    category: 'Blackwork',
    year: '2025',
    image: '/src/assets/images/tattoo_blackwork_engraving_1796336788779.jpg',
    artist: 'Mateo Silva',
    placement: 'Full Sleeve',
    duration: '14 hrs · 2 sessions',
    summary:
      'An architectural sleeve inspired by Renaissance woodcut engravings, weaving classical arches, acanthus leaves, and bold blackwork contrast.',
    concept:
      'Build graphic armor that moves naturally with the musculature of the arm while remaining unmistakably legible from across the room.',
    technique:
      'Calibrated cross-hatching and saturated black fills layered across two full-day sessions spaced four weeks apart.',
    details: [
      '360° anatomical mapping custom-tailored to the arm',
      'Etched cross-hatching & deep velvet black packing',
      'Two private full-day sessions at Quiet Giant',
      'Post-session soothing recovery protocol included',
    ],
    aftercareNote: 'Daily SPF 50+ sun protection recommended once fully healed.',
  },
  {
    id: '4',
    number: '04',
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
      'Laser-leveled symmetrical linework accented with airy micro-dotwork gradients fading gracefully across the shoulders.',
    details: [
      'Direct anatomical measurements & posture stencil trial',
      'Micro-dotwork gradients & razor-fine linework',
      'Exclusive one-of-one design never repeated',
      'Complimentary botanical aftercare kit included',
    ],
    aftercareNote: 'Avoid tight straps, direct sun, and heavy steam for the first 10 days.',
  },
  {
    id: '5',
    number: '05',
    title: 'Obsidian Serpent',
    category: 'Blackwork',
    year: '2025',
    image: '/src/assets/images/tattoo_obsidian_serpent_1796336790364.jpg',
    artist: 'Jenna',
    placement: 'Shoulder & Scapula',
    duration: '5.5 hrs · 1 session',
    summary:
      'A sinuous serpent sculpted with tight pepper-shaded scales and taut black curves that wrap organically across the shoulder.',
    concept:
      'Follow the natural arc of the shoulder blade to evoke quiet motion and sculptural relief without visual clutter.',
    technique:
      'Precision whip-shading paired with individually stippled scale texture for a rich, velvety grain.',
    details: [
      'Freehand-adjusted flow tailored to your natural posture',
      'High-density whip-shading & stippled scale detail',
      'Pure vegan carbon pigments',
      'One-month healed check-in included',
    ],
    aftercareNote: 'Cleanse gently morning and night with fragrance-free pH-neutral soap for 14 days.',
  },
  {
    id: '6',
    number: '06',
    title: 'Anatomical Study',
    category: 'Micro-Realism',
    year: '2024',
    image: '/src/assets/images/tattoo_classic_sketch_1796336791745.jpg',
    artist: 'Jenna',
    placement: 'Inner Forearm',
    duration: '5 hrs · 1 session',
    summary:
      'A dialogue between archival anatomical plates and gothic rose geometry, inked with steady line precision and whisper-soft stippling.',
    concept:
      'Unite the rigor of architectural drafting with the intimacy of antique sketchbook studies along the inner arm.',
    technique:
      'Fine 3RL outlines combined with airy stippling to carve depth while keeping the surrounding skin bright and breathable.',
    details: [
      'Preparatory study drawn from archival engraving references',
      'Fine stippling & precision geometric alignment',
      'Private appointment inside Quiet Giant San Diego',
      'Complimentary touch-up if needed',
    ],
    aftercareNote: 'Light breathable hydration applied in thin layers for three weeks.',
  },
];

export const AGENCY_SERVICES: AgencyServiceItem[] = [
  {
    number: '01',
    title: 'Fine Line',
    description:
      'Surgical single-needle precision. Botanical compositions, editorial script, and timeless minimalism engineered to age cleanly for decades.',
    capabilities: ['Single Needle', 'Botanical', 'Minimalism', 'Editorial Script'],
    process: [
      'Private consultation & placement study tailored to your anatomy',
      'One-of-one original artwork calibrated to your skin tone and scale',
      'Calm private-suite tattooing with REACH-certified vegan pigments',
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
      'Full creative guidance for large multi-session concepts, artistic cover-ups, or thoughtful reworkings of existing tattoos.',
    capabilities: ['Private Consult', 'Cover-Up', 'Large Scale', 'Reworks'],
    process: [
      'In-person skin assessment or evaluation of your existing tattoo',
      'Bespoke artistic direction and multi-session scheduling plan',
      'Confidential private appointments at Quiet Giant San Diego',
    ],
    typicalRate: 'Custom Quote · Complimentary Consultation',
  },
];

export const ABOUT_STATS: StatItem[] = [
  { value: '2,400+', label: 'Signed Pieces' },
  { value: '08', label: 'Years Inking' },
  { value: '04', label: 'Resident Artists' },
  { value: '100%', label: 'Sterile & Vegan' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'jenna',
    name: 'Jenna',
    role: 'Founder · Fine Line & Botanical',
    monogram: 'JN',
    discipline: 'Single Needle & Botanical',
    variant: 'arch',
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
      'No design is ever tattooed twice. Every piece is drawn exclusively for your anatomy, movement, and personal story.',
  },
  {
    title: 'Clinical Hygiene',
    description:
      'Hospital-grade single-use cartridges, vegan REACH-compliant inks, and medical sterilization protocols for every session.',
  },
  {
    title: 'Timeless',
    description:
      'We engineer tattoos meant to stay crisp and legible decades from now—far beyond passing trends.',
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
