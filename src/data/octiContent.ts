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

export interface FloatingOctiItem {
  id: string;
  src: string;
  section: 'origin' | 'editions' | 'bench';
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
  src: '/assets/nebula-deep-vibrant.jpg',
};

export const THEMED_RENDER_SLIDES: ThemedRenderSlide[] = [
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
  {
    id: 'spider',
    name: 'Jumping Spider Octi',
    subtitle: 'Six glossy little eyes & cozy fuzzy-style legs',
    src: '/assets/octi-spider-cutout.png',
    alt: '3D render of a cozy brown Jumping Spider Octi with six glossy dark eyes and curved legs',
    softGlowClass: 'from-[#E2B58D]/24 via-[#A07A5B]/10 to-transparent',
  },
  {
    id: 'cat',
    name: 'Black Cat Octi',
    subtitle: 'Pointy ears & warm moonlit-gold eyes',
    src: '/assets/octi-cat-cutout.png',
    alt: '3D render of Black Cat Octi with cute pointed cat ears and glowing warm golden eyes',
    softGlowClass: 'from-[#F2D27A]/22 via-[#8A94D6]/12 to-transparent',
  },
];

export const FLOATING_THEMED_OCTIS: FloatingOctiItem[] = [
  {
    id: 'float-snowman-editions',
    src: '/assets/octi-snowman-cutout.png',
    section: 'editions',
    positionClass: 'hidden xl:block absolute left-3 top-28 w-24 2xl:left-8 2xl:w-32 opacity-85',
    animationClass: 'animate-octi-float',
  },
  {
    id: 'float-santa-editions',
    src: '/assets/octi-santa-cutout.png',
    section: 'editions',
    positionClass: 'hidden xl:block absolute right-3 bottom-24 w-28 2xl:right-8 2xl:w-36 opacity-85',
    animationClass: 'animate-octi-float-alt',
  },
  {
    id: 'float-spider-bench',
    src: '/assets/octi-spider-cutout.png',
    section: 'bench',
    positionClass: 'hidden xl:block absolute left-3 bottom-20 w-24 2xl:left-8 2xl:w-32 opacity-80',
    animationClass: 'animate-octi-float-alt',
  },
];

export const LINEUP_MEDIA = {
  src: '/assets/aistudio/HalloweenOcti_af16997f.jpg',
  alt: 'Panoramic lineup of nine 3D-printed Halloween Octi charms including skulls, little devils, black cats, a hooded grim reaper, and multi-eyed spiders',
  title: 'The Spooky Crew',
  meta: '9 Mini Editions · Skulls, Cats, Devils, Spiders & Reaper',
  description:
    'Same round cosmic friend, nine delightfully mischievous personalities—each topped with a colorful cord loop ready for bags, desks, or rear-view mirrors.',
};

export const PUMPKIN_TRIO_MEDIA = {
  src: '/assets/aistudio/IMG_3134_01446a04.jpg',
  alt: 'Three bright orange 3D-printed Pumpkin Octis with happy, mischievous, and heart-eyed jack-o-lantern faces sitting on a sparkling black starfield',
  title: 'The Pumpkin Patch Trio',
  meta: '3 Faces · Happy, Mischievous & Heart-Eyes',
  description:
    'Bright orange pumpkin Octis with green cord stems—each sculpted with its own face, from sweet heart-eyes to a sneaky jack-o’-lantern grin.',
};

export const GLOW_PUMPKIN_MEDIA = {
  src: '/assets/aistudio/IMG_3197_ec69f606.jpg',
  alt: 'Pumpkin Octi figurine glowing warm orange from within against a dark starry sky',
  title: 'Built to Glow in the Dark',
  meta: 'Light-Up & Glow Editions · Night-Sky Ready',
  description:
    'Whether it’s Classic Octi’s phosphor-green eyes or a glowing jack-o’-lantern smirk, these little guys really come alive once the lights go down.',
};

export const PRINT_BED_MEDIA = {
  src: '/assets/aistudio/IMG_3058_92a3d558.jpg',
  alt: 'Twenty matte-black 3D-printed Octis with glow-in-the-dark eyes lined up in neat rows on a textured 3D printer build plate',
  caption: 'Twenty Classic Space Octis fresh off the print bed',
};

export const EARLY_HANDHELD_MEDIA = {
  src: '/assets/aistudio/IMG_3053_3c3ff57e.jpg',
  alt: 'One of the earliest 3D-printed black Space Octis with glowing green eyes and an early braided lime cord',
  title: 'One of the very first prints',
  caption: 'Early test run with the original braided string—the hanging cords have evolved since then.',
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
