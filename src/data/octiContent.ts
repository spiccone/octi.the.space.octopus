export interface UpcomingConcept {
  id: string;
  label: string;
  note: string;
}

export interface MakerHighlight {
  title: string;
  body: string;
}

export const HERO_OCTI_MODEL = {
  src: '/assets/octi-cosmic-cutout.png',
  eyesOverlaySrc: '/assets/octi-cosmic-eyes.png',
  fallbackSrc: '/assets/aistudio/Screenshot_2026-12-11_at_10.19.04_AM_4311f149.png',
  alt: 'Star-dusted dark cosmic 3D render of Octi the Space Octopus with smooth dome and slowly color-shifting glowing eyes',
};

export const HERO_NEBULA_BACKDROP = {
  src: '/src/assets/images/nebula_painterly_backdrop_1797010341529.jpg',
};

export const ORIGIN_MEDIA = {
  src: '/assets/aistudio/IMG_3053_3c3ff57e.jpg',
  alt: 'Classic matte-black 3D-printed Octi the Space Octopus with glowing green eyes and braided lime cord held in front of a constellation star map',
  caption: 'Classic Space Octi · Glow-in-the-dark eyes & braided hanging cord',
};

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

export const UPCOMING_CONCEPTS: UpcomingConcept[] = [
  {
    id: 'classic-glow',
    label: 'Classic Glow-Eye Octi',
    note: 'Matte black with glowing green eyes and a hanging cord.',
  },
  {
    id: 'spooky-crew',
    label: 'Skulls, Cats & Spooky Crew',
    note: 'Hooded reapers, tiny devils, black cats, and spiders.',
  },
  {
    id: 'pumpkin-patch',
    label: 'Glowing Pumpkin Trio',
    note: 'Happy, sneaky, and heart-eyed pumpkin pals.',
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
    body: 'Printed in neat rows right at home, inspected one by one, and strung with cords by hand.',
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
