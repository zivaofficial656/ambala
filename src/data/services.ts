export type ServiceCategory = 'classic' | 'therapeutic' | 'ritual' | 'couple';

export interface SpaService {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  idealFor: string;
  pressureLevel: string;
  suggestedDurations: string[];
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  featuredOnHome: boolean;
}

export const spaServices: SpaService[] = [
  {
    id: 'swedish-massage',
    slug: 'swedish-massage',
    name: 'Swedish Massage',
    category: 'classic',
    shortDescription:
      'Long, flowing strokes designed to quiet the mind, soften everyday stiffness, and encourage restful circulation.',
    fullDescription:
      'Our Swedish Massage follows a calm, rhythmic sequence of gliding strokes, gentle kneading, and light effleurage using warmed botanical oils. Tailored to your comfort, it invites deep stillness and helps ease the physical weight of busy schedules.',
    benefits: [
      'Encourages gentle full-body relaxation and calmer breathing',
      'Helps ease mild muscular tightness across the back and shoulders',
      'Supports healthy surface circulation with soothing rhythmic touch',
      'Ideal introduction to professional spa therapy',
    ],
    idealFor: 'First-time spa guests and anyone seeking calm, restorative relaxation.',
    pressureLevel: 'Light to Medium',
    suggestedDurations: ['60 min', '90 min'],
    image: '/images/swedish-massage-room-ambala.webp',
    imageAlt: 'Private Swedish massage suite with crisp linens, bathrobe, fresh flowers, and glass shower at Pretty Spa Ambala',
    imageWidth: 765,
    imageHeight: 1020,
    featuredOnHome: true,
  },
  {
    id: 'deep-tissue-massage',
    slug: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    category: 'therapeutic',
    shortDescription:
      'Focused, deliberate pressure targeting deeper muscle layers to release stubborn tension and postural fatigue.',
    fullDescription:
      'Performed at a measured, attentive pace, Deep Tissue Massage applies sustained pressure along areas of tightness such as the neck, upper back, lower lumbar, and calves. Therapists communicate throughout to keep intensity comfortable and purposeful.',
    benefits: [
      'Addresses chronic tension held in deeper muscle groups',
      'Helps improve ease of movement after travel or long desk hours',
      'Combines slow myofascial release with warming herbal oil',
      'Pressure carefully calibrated to individual comfort',
    ],
    idealFor: 'Guests experiencing shoulder, back, or post-activity muscle tightness.',
    pressureLevel: 'Medium to Firm',
    suggestedDurations: ['60 min', '90 min'],
    image: '/images/deep-tissue-massage-room-ambala.webp',
    imageAlt: 'Deep tissue treatment suite with warm cove ceiling light, massage bed, bathrobe, and glass rain shower at Pretty Spa Ambala',
    imageWidth: 765,
    imageHeight: 1020,
    featuredOnHome: true,
  },
  {
    id: 'aromatherapy',
    slug: 'aromatherapy',
    name: 'Aromatherapy',
    category: 'ritual',
    shortDescription:
      'Gentle full-body massage paired with pure botanical essential oil blends to soothe the senses and uplift mood.',
    fullDescription:
      'Aromatherapy blends slow, enveloping touch with calming aromatic notes selected before your session—such as lavender, eucalyptus, or warm citrus. Designed to harmonize body and mind, it leaves the skin lightly nourished and the senses unhurried.',
    benefits: [
      'Personalized botanical oil aroma chosen to match your mood',
      'Promotes mental stillness and sensory decompression',
      'Gentle flowing strokes suited to sensitive stress relief',
      'Leaves skin feeling soft and delicately conditioned',
    ],
    idealFor: 'Guests seeking sensory calm, better wind-down, and gentle touch.',
    pressureLevel: 'Light to Medium',
    suggestedDurations: ['60 min', '90 min'],
    image: '/images/aromatherapy-vanity-mirror-ambala.webp',
    imageAlt: 'Ornate gold-framed vanity mirror with aromatherapy oils, fresh roses, and warm mosaic pendant lamps at Pretty Spa Ambala',
    imageWidth: 765,
    imageHeight: 1020,
    featuredOnHome: true,
  },
  {
    id: 'balinese-massage',
    slug: 'balinese-massage',
    name: 'Balinese Massage',
    category: 'ritual',
    shortDescription:
      'A restorative blend of acupressure, long rolling strokes, and warm aromatic oils inspired by island rituals.',
    fullDescription:
      'Rooted in traditional Indonesian wellness practices, Balinese Massage layers gentle stretching, palm pressure, and continuous flowing strokes to release both surface tension and deeper fatigue while preserving a deeply serene rhythm.',
    benefits: [
      'Harmonizes gentle acupressure with smooth gliding movements',
      'Encourages deep warmth and overall physical lightness',
      'Creates a quiet, unhurried full-body wellness ritual',
      'Pairs naturally with floral and woody essential oils',
    ],
    idealFor: 'Guests looking for a balanced, restorative traditional spa ritual.',
    pressureLevel: 'Medium',
    suggestedDurations: ['60 min', '90 min'],
    image: '/images/balinese-massage-suite-ambala.webp',
    imageAlt: 'Warm-lit Balinese circular bed suite with twin backlit oval mirrors, brass sink, and purple orchids at Pretty Spa Ambala',
    imageWidth: 765,
    imageHeight: 1020,
    featuredOnHome: true,
  },
  {
    id: 'thai-massage',
    slug: 'thai-massage',
    name: 'Thai Massage',
    category: 'therapeutic',
    shortDescription:
      'Rhythmic assisted stretching and acupressure performed on a cushioned floor mat to invite flexibility and balance.',
    fullDescription:
      'Conducted without oil in comfortable loose attire on a plush floor suite, Thai Massage combines deliberate thumb and palm compressions with guided yoga-inspired stretches to open tight joints and gently re-energize the entire body.',
    benefits: [
      'Supports joint mobility and gentle postural openness',
      'No oil required — ideal for an invigorating daytime reset',
      'Rhythmic compressions along natural lines of tension',
      'Leaves the body feeling stretched, grounded, and lighter',
    ],
    idealFor: 'Guests who prefer stretching and revitalizing pressure over oil massage.',
    pressureLevel: 'Medium to Firm',
    suggestedDurations: ['60 min', '90 min'],
    image: '/images/buddha-theme-spa-suite-ambala.webp',
    imageAlt: 'Circular spa suite with sculpted Buddha wall relief, carved glowing leaf ceiling, and ambient mood lighting at Pretty Spa Ambala',
    imageWidth: 765,
    imageHeight: 1020,
    featuredOnHome: true,
  },
  {
    id: 'head-shoulder-massage',
    slug: 'head-shoulder-massage',
    name: 'Head & Shoulder Massage',
    category: 'classic',
    shortDescription:
      'Targeted relief for the scalp, temples, neck, and upper back to quickly ease mental fatigue and desk strain.',
    fullDescription:
      'A concise yet deeply comforting treatment focused on the areas that hold everyday tension first. Slow kneading along the neck and shoulders transitions into soothing scalp work designed to quiet busy thoughts in a serene environment.',
    benefits: [
      'Focused attention on neck, upper trapezius, and scalp tension',
      'Convenient shorter session suited to busy weekdays',
      'Optional warm oil for scalp nourishment or dry technique',
      'Promotes immediate feelings of calm clarity',
    ],
    idealFor: 'Professionals, travellers, and guests seeking targeted upper-body ease.',
    pressureLevel: 'Gentle to Medium',
    suggestedDurations: ['30 min', '45 min'],
    image: '/images/buddha-meditation-alcove-ambala.webp',
    imageAlt: 'Peaceful illuminated Buddha alcove with fresh marigold garland and warm candlelight at Pretty Spa Ambala',
    imageWidth: 574,
    imageHeight: 1020,
    featuredOnHome: true,
  },
  {
    id: 'couple-massage',
    slug: 'couple-massage',
    name: 'Couple Massage',
    category: 'couple',
    shortDescription:
      'Share an unhurried sanctuary side by side in a private double suite tailored to each partner’s preferred touch.',
    fullDescription:
      'Our private couple suite welcomes two guests for synchronized wellness treatments prepared with soft linens, gentle ambient lighting, and calm acoustics. Each guest may choose their preferred pressure and aroma for a genuinely personal shared pause.',
    benefits: [
      'Dedicated private double treatment suite for complete tranquility',
      'Individually tailored pressure and aromatic oil selections',
      'Peaceful setting suited for anniversaries or quiet weekends',
      'Unrushed pre- and post-treatment relaxation ambience',
    ],
    idealFor: 'Couples, partners, or close friends celebrating calm time together in Ambala.',
    pressureLevel: 'Customized per Guest',
    suggestedDurations: ['60 min', '90 min'],
    image: '/images/couple-massage-suite-ambala.webp',
    imageAlt: 'Private couple massage suite with twin therapy beds, warm pendant lights, ambient glow, and jacuzzi view at Pretty Spa Ambala',
    imageWidth: 1280,
    imageHeight: 960,
    featuredOnHome: true,
  },
  {
    id: 'full-body-relaxation',
    slug: 'full-body-relaxation',
    name: 'Full Body Relaxation',
    category: 'classic',
    shortDescription:
      'A complete head-to-toe soothing session blending warm towels, serene strokes, and calming atmosphere.',
    fullDescription:
      'Created for unhurried restoration, our Full Body Relaxation treatment moves smoothly from back and shoulders to arms, legs, feet, and scalp. Gentle warmth and quiet attention help you disconnect from daily noise and rediscover inner ease.',
    benefits: [
      'Comprehensive head-to-toe relaxation in one calm session',
      'Thoughtful pacing that emphasizes stillness and comfort',
      'Fresh sanitized linens and warm towel finishing touches',
      'Tailored gently to personal sensitivity and preferences',
    ],
    idealFor: 'Anyone seeking a complete full body massage in Ambala to unwind deeply.',
    pressureLevel: 'Light to Medium',
    suggestedDurations: ['60 min', '90 min'],
    image: '/images/full-body-massage-room-ambala.webp',
    imageAlt: 'Serene twin-bed relaxation room with backlit greenery wall arches, rolled white towels, and orchid stems at Pretty Spa Ambala',
    imageWidth: 765,
    imageHeight: 1020,
    featuredOnHome: true,
  },
];

export const serviceCategories: { id: ServiceCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Treatments' },
  { id: 'classic', label: 'Classic Relaxation' },
  { id: 'therapeutic', label: 'Therapeutic & Stretch' },
  { id: 'ritual', label: 'Sensory Rituals' },
  { id: 'couple', label: 'Couple Suite' },
];
