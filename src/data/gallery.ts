export type GalleryCategory =
  | 'all'
  | 'interiors'
  | 'massage-rooms'
  | 'relaxation'
  | 'ambience'
  | 'wellness';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'interiors', label: 'Luxury Interiors' },
  { id: 'massage-rooms', label: 'Massage Rooms' },
  { id: 'relaxation', label: 'Relaxation Areas' },
  { id: 'ambience', label: 'Spa Ambience' },
  { id: 'wellness', label: 'Wellness Facilities' },
];

/**
 * Complete collection of all 20 original Pretty Spa Ambala photographs.
 * Zero duplicate images appear in this gallery.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-13',
    title: 'Signature Couple Sanctuary',
    caption: 'Twin massage beds, blossom accent tree, ornate mirror, rain shower, and jacuzzi alcove.',
    category: 'massage-rooms',
    image: '/images/prityspa13.webp',
    alt: 'Wide view of the signature couple spa suite with two massage beds, cherry blossom tree, gold mirror, and jacuzzi at Pretty Spa Ambala',
    width: 1280,
    height: 960,
  },
  {
    id: 'gal-9',
    title: 'Grand Reception Lounge',
    caption: 'Warm illuminated leaf panels, chandelier glow, and plush guest seating upon arrival.',
    category: 'interiors',
    image: '/images/prityspa9.webp',
    alt: 'Pretty Spa Ambala reception desk with backlit leaf wall panels, crystal chandelier, and velvet waiting sofa',
    width: 574,
    height: 1020,
  },
  {
    id: 'gal-6',
    title: 'Oval-Mirror Circular Suite',
    caption: 'Sculpted cove ceiling, twin backlit mirrors, and a hammered brass vessel basin.',
    category: 'relaxation',
    image: '/images/prityspa6.webp',
    alt: 'Luxury circular spa bed beneath cove lighting with twin backlit oval mirrors and golden sink at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-20',
    title: 'Hydro Jacuzzi & Steam Suite',
    caption: 'Deep marble-walled hydro-jet tub paired with a private glass steam shower enclosure.',
    category: 'wellness',
    image: '/images/prityspa20.webp',
    alt: 'Private spa jacuzzi bathtub beside a marble glass steam shower and prepared massage bed with red roses at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-16',
    title: 'Botanical Twin Suite',
    caption: 'Backlit greenery wall arches, palm accents, and crisp rolled linens for calm sessions.',
    category: 'massage-rooms',
    image: '/images/prityspa16.webp',
    alt: 'Two side-by-side massage beds framed by illuminated green botanical wall arches and orchids at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-4',
    title: 'Serenity Round-Bed Suite',
    caption: 'White blossom tree, feather-motif walls, plush lounge chair, and private glass shower.',
    category: 'relaxation',
    image: '/images/prityspa4.webp',
    alt: 'Circular luxury spa suite with white floral tree, feather wallpaper, armchair, and orchid towels at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-3',
    title: 'Private Couple Therapy Suite',
    caption: 'Warm pendant lanterns, twin therapy tables, and glass-enclosed jacuzzi access.',
    category: 'massage-rooms',
    image: '/images/prityspa3.webp',
    alt: 'Couple massage room with two white-draped beds, warm gold pendant lamps, and mood lighting at Pretty Spa Ambala',
    width: 1280,
    height: 960,
  },
  {
    id: 'gal-10',
    title: 'Ornate Vanity & Aroma Corner',
    caption: 'Gilded mirror, mosaic hanging lamps, fresh roses, and essential oil amenity tray.',
    category: 'interiors',
    image: '/images/prityspa10.webp',
    alt: 'Gold-framed vanity mirror with pendant lamps, fresh orange roses, dark basin, and spa oils at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-17',
    title: 'Orchid Round-Bed Lounge',
    caption: 'Golden backlit twin mirrors, fresh floral vanity, and soft ambient under-bed glow.',
    category: 'relaxation',
    image: '/images/prityspa17.webp',
    alt: 'Round massage bed prepared with purple orchids facing twin golden backlit mirrors and brass basin at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-2',
    title: 'Buddha Relief Signature Room',
    caption: 'Carved glowing leaf ceiling, tranquil Buddha wall art, and circular wellness bed.',
    category: 'ambience',
    image: '/images/prityspa2.webp',
    alt: 'Signature circular spa suite featuring carved backlit leaf ceiling and serene Buddha wall sculpture at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-5',
    title: 'Swedish Private Room',
    caption: 'Bright botanical wallpaper, soft bathrobe, rolled white towels, and attached shower.',
    category: 'massage-rooms',
    image: '/images/prityspa5.webp',
    alt: 'Bright private massage room with white bathrobe, floral wallpaper, palm plant, and fresh flowers at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-11',
    title: 'Marble Steam & Shower Room',
    caption: 'Veined marble-style glass shower cubicle, backlit oval mirror, and velvet ottoman.',
    category: 'wellness',
    image: '/images/prityspa11.webp',
    alt: 'Attached glass steam shower cubicle with marble tiles, backlit mirror, and black vessel sink at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-18',
    title: 'Illuminated Buddha Alcove',
    caption: 'Serene white Buddha sculpture adorned with fresh marigolds and soft candlelight.',
    category: 'ambience',
    image: '/images/prityspa18.webp',
    alt: 'Glowing white Buddha statue with marigold garland and tea-light candle inside Pretty Spa Ambala',
    width: 574,
    height: 1020,
  },
  {
    id: 'gal-7',
    title: 'Deep Tissue Private Suite',
    caption: 'Warm ceiling cove glow paired with calming blue-lit rain shower ambience.',
    category: 'massage-rooms',
    image: '/images/prityspa7.webp',
    alt: 'Private deep tissue massage room with warm cove lighting and blue-illuminated glass shower at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-1',
    title: 'Lounge & Couple Retreat',
    caption: 'Side-by-side relaxation armchairs, massage beds, steam enclosure, and jacuzzi view.',
    category: 'relaxation',
    image: '/images/prityspa1.webp',
    alt: 'Couple retreat suite with plush armchairs, massage beds, glass steam enclosure, and jacuzzi tub at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-14',
    title: 'Golden Buddha Entrance',
    caption: 'Warm illuminated wall niches welcoming guests into the private couple suite.',
    category: 'ambience',
    image: '/images/prityspa14.webp',
    alt: 'Entryway with three illuminated golden Buddha niches opening to the couple spa suite at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-8',
    title: 'Botanical Suite Vanity',
    caption: 'Leaf-patterned wallpaper, illuminated round mirror, guest bathrobe, and fresh florals.',
    category: 'interiors',
    image: '/images/prityspa8.webp',
    alt: 'Botanical wallpaper spa vanity corner with glowing round mirror, white floral tree, and bathrobe at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-19',
    title: 'Ambient Sanctuary Corridor',
    caption: 'Mood-lit hallway guiding guests past backlit Buddha artwork and flowering accents.',
    category: 'interiors',
    image: '/images/prityspa19.webp',
    alt: 'Mood-lit spa corridor with backlit Buddha artwork, palm plant, and white blossom tree at Pretty Spa Ambala',
    width: 765,
    height: 1020,
  },
  {
    id: 'gal-15',
    title: 'Jacuzzi Suite Ambience',
    caption: 'Twin therapy beds dressed with fresh robes and petals overlooking the soaking tub.',
    category: 'wellness',
    image: '/images/prityspa15.webp',
    alt: 'Couple massage beds dressed with bathrobes and petals beneath pendant lights beside the jacuzzi at Pretty Spa Ambala',
    width: 574,
    height: 1020,
  },
  {
    id: 'gal-12',
    title: 'Warm Pendant Lighting Detail',
    caption: 'Intricate glowing pendant globes layered above sculpted ceilings and mood strips.',
    category: 'ambience',
    image: '/images/prityspa12.webp',
    alt: 'Warm golden pendant lights suspended from a textured ceiling canopy inside Pretty Spa Ambala',
    width: 574,
    height: 1020,
  },
];

/**
 * Subset displayed in the Homepage Gallery strip — 3 distinct spaces
 * with ZERO image repetition anywhere on the Homepage.
 */
export const homeGalleryItems: GalleryItem[] = [
  galleryItems[1], // prityspa9.webp (Reception)
  galleryItems[2], // prityspa6.webp (Oval-Mirror Circular Suite)
  galleryItems[3], // prityspa20.webp (Hydro Jacuzzi & Steam Suite)
];
