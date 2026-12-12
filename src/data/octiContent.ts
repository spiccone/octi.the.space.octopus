export const CONTACT_EMAIL = 'info@octi.space';

export interface NavLinkItem {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { href: '#signup', label: 'Drop List' },
  { href: '#origin', label: 'Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#bench', label: 'Print Bed' },
];

export interface UpcomingConcept {
  id: string;
  label: string;
  note: string;
}

export interface MakerHighlight {
  title: string;
  body: string;
}

export interface ThemedRenderSlide {
  id: string;
  name: string;
  subtitle: string;
  src: string;
  alt: string;
  softGlowClass: string;
}

export interface PastOctiColorway {
  id: string;
  name: string;
  swatchClass: string;
  src: string;
  alt: string;
  photoSrc?: string;
  photoAlt?: string;
}

export interface PastOctiRender {
  id: string;
  name: string;
  editionNote: string;
  src: string;
  alt: string;
  photoSrc?: string;
  photoAlt?: string;
  colorways?: PastOctiColorway[];
}

export interface PumpkinGallerySlide {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export interface GalleryPhotoCard {
  id: string;
  title: string;
  conceptName: string;
  voteLabel: string;
  meta: string;
  description: string;
  src: string;
  alt: string;
  surfaceClass: string;
  slides?: PumpkinGallerySlide[];
}

export interface FloatingOctiItem {
  id: string;
  src: string;
  section: 'origin' | 'gallery' | 'bench';
  positionClass: string;
  animationClass: string;
}

export const HERO_OCTI_MODEL = {
  src: '/assets/octi-cosmic-harmonized.png',
  eyesOverlaySrc: '/assets/octi-cosmic-eyes.png',
  fallbackSrc: '/assets/aistudio/Screenshot_2026-12-11_at_10.19.04_AM_4311f149.png',
  alt: 'Star-dusted dark cosmic 3D render of Octi the Space Octopus with smooth dome and slowly color-shifting glowing eyes',
};

export const HERO_NEBULA_BACKDROP = {
  src: '/assets/nebula-vector-cosmic.jpg',
};

/* Featured renders next to the Origin Story (Snowman & Santa only, no "current" label) */
export const FEATURED_RENDER_SLIDES: ThemedRenderSlide[] = [
  {
    id: 'snowman',
    name: 'Snowman Octi',
    subtitle: 'Blue beanie, carrot nose & mittens on every tentacle',
    src: '/assets/octi-snowman-cutout.png',
    alt: '3D render of Snowman Octi wearing a knit blue beanie, scarf, carrot nose, and tiny blue mittens on each tentacle',
    softGlowClass: 'from-[#9BC8FF]/20 via-[#74B3E8]/8 to-transparent',
  },
  {
    id: 'santa',
    name: 'Santa Octi',
    subtitle: 'Curled mustache, holiday hat & tiny white cuffs',
    src: '/assets/octi-santa-cutout.png',
    alt: '3D render of Santa Octi wearing a red Santa hat, white beard and mustache, and fluffy white cuffs on every tentacle',
    softGlowClass: 'from-[#FF948A]/20 via-[#F2D27A]/8 to-transparent',
  },
];

/* Past Octi 3D renders carousel underneath the Origin Story (supports colorways & real-photo toggle) */
export const PAST_OCTI_RENDERS: PastOctiRender[] = [
  {
    id: 'past-demon',
    name: 'Demon Octi',
    editionNote: 'Spooky Crew · Curved black horns & mischief',
    src: '/assets/octi-demon-blue-cutout.png',
    alt: '3D render of glowing cyan-blue Demon Octi with glossy curved black horns and dark eyes',
    colorways: [
      {
        id: 'demon-blue',
        name: 'Blue',
        swatchClass: 'bg-[#19C4E8]',
        src: '/assets/octi-demon-blue-cutout.png',
        alt: '3D render of glowing cyan-blue Demon Octi with glossy curved black horns and dark eyes',
        photoSrc: '/assets/octi-demon-blue-photo-zoomed.jpg',
        photoAlt:
          'Close-up real photo of a glowing cyan-blue 3D-printed Demon Octi with curved black horns against a dark starry backdrop',
      },
      {
        id: 'demon-red',
        name: 'Red',
        swatchClass: 'bg-[#A63A32]',
        src: '/assets/octi-demon-cutout.png',
        alt: '3D render of crimson red Demon Octi with glossy curved black horns and dark eyes',
      },
    ],
  },
  {
    id: 'past-cat',
    name: 'Black Cat Octi',
    editionNote: 'Spooky Crew · Pointy ears & golden eyes',
    src: '/assets/octi-cat-cutout.png',
    alt: '3D render of Black Cat Octi with pointed cat ears and glowing warm golden eyes',
  },
  {
    id: 'past-spider',
    name: 'Jumping Spider Octi',
    editionNote: 'Spooky Crew · Six glossy spider eyes',
    src: '/assets/octi-spider-cutout.png',
    alt: '3D render of a cozy brown Jumping Spider Octi with six glossy dark eyes and curved legs',
  },
  {
    id: 'past-classic',
    name: 'Classic Space Octi',
    editionNote: 'Original Form · Starry midnight & glowing eyes',
    src: '/assets/octi-cosmic-harmonized.png',
    alt: '3D render of Classic Space Octi dusted with tiny constellations and glowing eyes',
  },
];

export const FLOATING_THEMED_OCTIS: FloatingOctiItem[] = [
  {
    id: 'float-snowman-gallery',
    src: '/assets/octi-snowman-cutout.png',
    section: 'gallery',
    positionClass:
      'hidden min-[1360px]:block absolute left-[calc((100%-1160px)/4)] top-28 w-20 -translate-x-1/2 2xl:w-28 opacity-85',
    animationClass: 'animate-octi-float-alt',
  },
  {
    id: 'float-santa-gallery',
    src: '/assets/octi-santa-cutout.png',
    section: 'gallery',
    positionClass:
      'hidden min-[1360px]:block absolute right-[calc((100%-1160px)/4)] bottom-24 w-24 translate-x-1/2 2xl:w-32 opacity-85',
    animationClass: 'animate-octi-float-alt',
  },
  {
    id: 'float-spider-bench',
    src: '/assets/octi-spider-cutout.png',
    section: 'bench',
    positionClass:
      'hidden min-[1360px]:block absolute left-[calc((100%-1160px)/4)] bottom-20 w-20 -translate-x-1/2 2xl:w-28 opacity-80',
    animationClass: 'animate-octi-float-alt',
  },
];

export const LINEUP_MEDIA = {
  src: '/assets/aistudio/HalloweenOcti_af16997f.jpg',
  alt: 'Panoramic lineup of nine 3D-printed Halloween Octi charms including skulls, little devils, black cats, a hooded grim reaper, and multi-eyed spiders',
  title: 'The Spooky Crew',
  meta: '9 Printed Mini Editions · Skulls, Cats, Devils, Spiders & Reaper',
  description:
    'Same round cosmic friend, nine delightfully mischievous personalities—each topped with a colorful cord loop ready for bags, desks, or rear-view mirrors.',
};

/* Combined Pumpkin Trio + Glowing Pumpkin slides sharing one Gallery card */
export const PUMPKIN_GALLERY_SLIDES: PumpkinGallerySlide[] = [
  {
    id: 'pumpkin-trio',
    label: 'Lights On · The Trio',
    src: '/assets/aistudio/IMG_3134_01446a04.jpg',
    alt: 'Three bright orange 3D-printed Pumpkin Octis with happy, mischievous, and heart-eyed jack-o-lantern faces sitting on a sparkling black starfield',
    caption:
      'Three orange pumpkin Octis with green cord stems—happy, mischievous, and heart-eyed.',
  },
  {
    id: 'pumpkin-glow',
    label: 'Lights Out · Glowing',
    src: '/assets/aistudio/IMG_3197_ec69f606.jpg',
    alt: 'Pumpkin Octi figurine glowing warm orange from within against a dark starry sky',
    caption:
      'Flip the lights off and the carved jack-o’-lantern grin shines warmly in the dark.',
  },
];

export const UNDIE_OCTI_MEDIA = {
  src: '/assets/undie-octi-clean.jpg',
  alt: 'Three sparkly black 3D-printed Undie Octi figurines with metallic purple, teal, and blush-pink criss-cross straps and pastel eyes sitting side by side',
  title: 'Undie Octi Trio',
  meta: 'Special Edition · Happy Thursday Cruiser Ride',
  description:
    'Made for lingerie night on the Happy Thursday cruiser ride—sparkly black prints dressed up in metallic purple, teal, and blush straps.',
};

export const GALLERY_PHOTO_CARDS: GalleryPhotoCard[] = [
  {
    id: 'gallery-pumpkins',
    title: 'Pumpkin Patch Octis',
    conceptName: 'Pumpkin Patch Octis',
    voteLabel: 'Vote for Pumpkins',
    meta: 'Seasonal Edition · Glow-in-the-Dark',
    description: PUMPKIN_GALLERY_SLIDES[0].caption,
    src: PUMPKIN_GALLERY_SLIDES[0].src,
    alt: PUMPKIN_GALLERY_SLIDES[0].alt,
    surfaceClass: 'bg-[#070914]',
    slides: PUMPKIN_GALLERY_SLIDES,
  },
  {
    id: 'gallery-undie',
    title: UNDIE_OCTI_MEDIA.title,
    conceptName: UNDIE_OCTI_MEDIA.title,
    voteLabel: 'Vote for Undie Octis',
    meta: UNDIE_OCTI_MEDIA.meta,
    description: UNDIE_OCTI_MEDIA.description,
    src: UNDIE_OCTI_MEDIA.src,
    alt: UNDIE_OCTI_MEDIA.alt,
    surfaceClass: 'bg-[#ECE6E1]',
  },
  {
    id: 'gallery-cyan-demon',
    title: 'Glow Demon Octi',
    conceptName: 'Demon Octi',
    voteLabel: 'Vote for Demon Octi',
    meta: 'Spooky Crew · Luminous Blue Print',
    description:
      'A glowing cyan-blue print of Demon Octi with curved black horns and jet-black eyes floating in a starry void.',
    src: '/assets/octi-demon-blue-photo-zoomed.jpg',
    alt: 'Close-up real photo of a glowing cyan-blue 3D-printed Demon Octi with curved black horns floating against a dark starry sequined backdrop',
    surfaceClass: 'bg-[#070914]',
  },
];

export const PRINT_BED_MEDIA = {
  src: '/assets/aistudio/IMG_3058_92a3d558.jpg',
  alt: 'Twenty matte-black 3D-printed Octis with glow-in-the-dark eyes lined up in neat rows on a textured 3D printer build plate',
  caption: 'Twenty Classic Space Octis fresh off the print bed',
};

export const EARLY_HANDHELD_MEDIA = {
  src: '/assets/aistudio/IMG_3053_3c3ff57e.jpg',
  alt: 'One of the earliest 3D-printed black Space Octis with glowing green eyes and an early braided lime cord',
  title: 'One of the very first prints',
  caption:
    'Early test run with the original braided string—the hanging cords have evolved since then.',
};

export const UPCOMING_CONCEPTS: UpcomingConcept[] = [
  {
    id: 'classic-glow',
    label: 'Classic Glow-Eye Octi',
    note: 'Matte black with glowing green eyes and updated hanging loop.',
  },
  {
    id: 'holiday-winter',
    label: 'Snowman & Santa Octi',
    note: 'Tiny mittens, pom-pom beanies, and festive cosmic beards.',
  },
  {
    id: 'spooky-crew',
    label: 'Cats, Spiders & Spooky Crew',
    note: 'Pointy cat ears, jumping spiders, hooded reapers, and pumpkins.',
  },
  {
    id: 'silly-things',
    label: 'Brand-New Silly Disguises',
    note: 'Snacks, tiny hats, cozy critters, and cosmic oddballs.',
  },
];

export const MAKER_HIGHLIGHTS: MakerHighlight[] = [
  {
    title: 'Small batches off my own printers',
    body: 'Printed in neat rows right at home, inspected one by one, and finished with updated cords by hand.',
  },
  {
    title: 'Palm-sized charms & desk buddies',
    body: 'Small enough to clip onto your bag or perch beside your monitor—with glowing eyes for late nights.',
  },
  {
    title: 'New silly forms every drop',
    body: 'Because Octi holds the whole universe, every batch brings fresh disguises shaped by your votes.',
  },
];
