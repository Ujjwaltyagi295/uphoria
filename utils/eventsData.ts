export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
};

export type EventDetail = {
  id: string;
  title: string;
  date: string;
  image: string;
  registerUrl: string;
};

export const CATEGORIES: Category[] = [
  { id: "1", name: "Music", slug: "music", description: "Romantic gigs and acoustic nights." },
  { id: "2", name: "Art", slug: "art", description: "Couples workshops and gallery walks." },
  { id: "3", name: "Dance", slug: "dance", description: "Salsa nights and ballroom dancing." },
  { id: "4", name: "Fashion", slug: "fashion", description: "Style events for the power couple." },
  { id: "5", name: "Drama", slug: "drama", description: "Theater dates and opera nights." },
  { id: "6", name: "Gaming", slug: "gaming", description: "Co-op challenges and arcade dates." },
  { id: "7", name: "Literary", slug: "literary", description: "Poetry readings and book launches." },
  { id: "8", name: "Photography", slug: "photography", description: "Capture memories together." },
  { id: "9", name: "Astronomy", slug: "astronomy", description: "Stargazing under the night sky." },
];

const EVENTS_BY_CATEGORY: Record<string, EventDetail[]> = {
  music: [
    {
      id: "music-aaroh",
      title: "Aaroh",
      date: "Feb 02, 2026",
      image: "/event/Aaroh.jpg",
      registerUrl: "https://unstop.com/p/aaroh-indian-solo-singing-uphoria-2026-bennett-university-bu-greater-noida-1607108",
    },
    {
      id: "music-bars-mayhem",
      title: "Bars Mayhem",
      date: "Feb 03, 2026",
      image: "/event/Bars_Mayhem.jpg",
      registerUrl: "https://unstop.com/p/bars-mayhem-solo-rap-battle-uphoria-2026-bennett-university-bu-greater-noida-1607126",
    },
    {
    id: "music-rockmania",
    title: "Rockmania",
    date: "Feb 03, 2026",
    image: "/event/Rockmania.jpg",
    registerUrl: "https://unstop.com/p/rockmania-battle-of-bands-uphoria-2026-bennett-university-bu-greater-noida-1607215",
  },
  {
    id: "music-raaga-refusion",
    title: "Raaga Refusion",
    date: "Feb 04, 2026",
    image: "/event/Raaga_Refusion.jpg",
    registerUrl: "https://unstop.com/p/raaga-refusion-duo-instrumental-uphoria-2026-bennett-university-bu-greater-noida-1607217",
  },
  {
    id: "music-reverb",
    title: "Reverb",
    date: "Feb 04, 2026",
    image: "/event/Reverb.jpg",
    registerUrl: "https://unstop.com/p/reverb-western-solo-singing-uphoria-2026-bennett-university-bu-greater-noida-1607211",
  },
  ],

  // Silhouette → Art
  art: [
    {
      id: "art-graffiti-groove",
      title: "Graffiti Groove",
      date: "Feb 06, 2026",
      image: "/event/Graffiti_Grooove.jpg",
      registerUrl: "https://unstop.com/p/graffiti-uphoria-2026-bennett-university-bu-greater-noida-1607284",
    },
  {
    id: "art-doodle-dash",
    title: "Doodle Dash",
    date: "Feb 06, 2026",
    image: "/event/Doodle_Dash.jpg",
    registerUrl: "https://unstop.com/p/doodling-uphoria-2026-bennett-university-bu-greater-noida-1607295",
  },
  {
    id: "art-sketch-sprint",
    title: "Sketch Sprint",
    date: "Feb 07, 2026",
    image: "/event/Sketch_Sprint.jpg",
    registerUrl: "https://unstop.com/p/sketching-uphoria-2026-bennett-university-bu-greater-noida-1607289",
  },
  {
    id: "art-mandala-magic",
    title: "Mandala Magic",
    date: "Feb 07, 2026",
    image: "/event/Mandala_Magic.jpg",
    registerUrl: "https://unstop.com/p/mandala-art-uphoria-2026-bennett-university-bu-greater-noida-1607294",
  },
  {
    id: "art-pixel-play",
    title: "Pixel Play",
    date: "Feb 08, 2026",
    image: "/event/Pixel_Play.jpg",
    registerUrl: "https://unstop.com/p/pixel-play-graphic-design-competition-uphoria-2026-bennett-university-bu-greater-noida-1607280",
  },
  ],

  // Rivaaz + Verve → Dance
  dance: [
    {
      id: "dance-nrityakala",
      title: "Nrityakala",
      date: "Feb 04, 2026",
      image: "/event/Nrityakala.jpg",
      registerUrl: "https://unstop.com/p/nrityakala-group-dance-uphoria-2026-bennett-university-bu-greater-noida-1607298",
    },
    {
      id: "dance-groove-wars",
      title: "Groove Wars",
      date: "Feb 08, 2026",
      image: "/event/Groove_Wars.jpg",
      registerUrl: "https://unstop.com/p/groove-wars-dance-competition-uphoria-2026-bennett-university-bu-greater-noida-1607276",
    },
    {
    id: "dance-chandrakala",
    title: "Chandrakala",
    date: "Feb 05, 2026",
    image: "/event/Chandrakala.jpg",
    registerUrl: "https://unstop.com/p/chandrakala-uphoria-2026-bennett-university-bu-greater-noida-1607144",
  },
  {
    id: "dance-kala-sangam",
    title: "Kala Sangam",
    date: "Feb 06, 2026",
    image: "/event/Kala_Sangam.jpg",
    registerUrl: "https://unstop.com/p/kala-sangam-duet-dance-uphoria-2026-bennett-university-bu-greater-noida-1607300",
  },
  {
    id: "dance-beat-blitz",
    title: "Beat Blitz",
    date: "Feb 07, 2026",
    image: "/event/Beat_Blitz.jpg",
    registerUrl: "https://unstop.com/p/beat-blitzsolo-dance-uphoria-2026-bennett-university-bu-greater-noida-1607482",
  },
  {
    id: "dance-freestyle-frenzy",
    title: "Freestyle Frenzy",
    date: "Feb 08, 2026",
    image: "/event/Freestyle_Frenzy.jpg",
    registerUrl: "https://unstop.com/p/freestyle-frenzy-freestyle-dance-battle-uphoria-2026-bennett-university-bu-greater-noida-1607264",
  },
  ],

  // Panache → Fashion
  fashion: [
    {
      id: "fashion-supernova",
      title: "Supernova",
      date: "Feb 06, 2026",
      image: "/event/Supernova.jpg",
      registerUrl: "https://unstop.com/p/supernova-uphoria-2026-bennett-university-bu-greater-noida-1607304",
    },
    {
      id: "fashion-mr-ms-uphoria",
      title: "Mr. & Ms. Uphoria",
      date: "Feb 07, 2026",
      image: "/event/Mr_&_Ms Uphoria_2026.jpg",
      registerUrl: "https://unstop.com/p/mr-and-miss-uphoria-26-talent-hunt-uphoria-2026-bennett-university-bu-greater-noida-1607302",
    },
  ],

  // Ansh → Drama
  drama: [
    {
      id: "drama-aagaaz",
      title: "Aagaaz",
      date: "Feb 04, 2026",
      image: "/event/Aagaz.jpg",
      registerUrl: "https://unstop.com/p/aagaz-street-play-uphoria-2026-bennett-university-bu-greater-noida-1607153",
    },
    {
      id: "drama-abhinay",
      title: "Abhinay",
      date: "Feb 05, 2026",
      image: "/event/Abhinay.jpg",
      registerUrl: "https://unstop.com/p/abhinay-monoact-uphoria-2026-bennett-university-bu-greater-noida-1607157",
    },
    {
  id: "drama-rangmanch",
  title: "Rangmanch",
  date: "Feb 06, 2026",
  image: "/event/Rangmanch.jpg",
  registerUrl: "https://unstop.com/p/rangmanch-stage-play-uphoria-2026-bennett-university-bu-greater-noida-1607169",
},
{
  id: "drama-improvleela",
  title: "Improvleela",
  date: "Feb 06, 2026",
  image: "/event/Improvleela.jpg",
  registerUrl: "https://unstop.com/p/ipmrovleela-improv-uphoria-2026-bennett-university-bu-greater-noida-1607172",
},
  ],

  // BU Gamers → Gaming
  gaming: [
    {
      id: "gaming-bgmi",
      title: "Battleground Blitz",
      date: "Feb 08, 2026",
      image: "/event/Battleground_Blitz.jpg",
      registerUrl: "https://unstop.com/p/bgmi-uphoria-2026-bennett-university-bu-greater-noida-1607449",
    },
    {
    id: "gaming-fifa",
    title: "FIFA Showdown",
    date: "Feb 09, 2026",
    image: "/event/Fifa_Showdown.jpg",
    registerUrl: "https://unstop.com/p/fifa-showdownfifa-uphoria-2026-bennett-university-bu-greater-noida-1607460",
  },
  {
    id: "gaming-tekken",
    title: "Tekken Showdown",
    date: "Feb 10, 2026",
    image: "/event/Tekken_Showdown.jpg",
    registerUrl: "https://unstop.com/p/tekken-showdowntekken-uphoria-2026-bennett-university-bu-greater-noida-1607465",
  },
  ],

  // Cerebrum + Comedy → Literary
  literary: [
    {
      id: "lit-mehfil-e-alfaz",
      title: "Mehfil-e-Alfaz",
      date: "Feb 03, 2026",
      image: "/event/Mehfil-E-Alfaaz.jpg",
      registerUrl: "https://unstop.com/events/mehfil-e-alfaaz-poetry-hindi-uphoria-2026-bennett-university-bu-greater-noida-1607228",
    },
    {
      id: "lit-comedy-clash",
      title: "Comedy Clash",
      date: "Feb 06, 2026",
      image: "/event/Comedy_Clash.jpg",
      registerUrl: "https://unstop.com/p/comedy-clash-uphoria-2026-bennett-university-bu-greater-noida-1607252",
    },
    {
    id: "lit-bardic-battles",
    title: "Bardic Battles",
    date: "Feb 04, 2026",
    image: "/event/Bardic_Battles.jpg",
    registerUrl: "https://unstop.com/p/bardic-battles-poetry-english-uphoria-2026-bennett-university-bu-greater-noida-1607223",
  },
  {
    id: "lit-just-a-minute",
    title: "Just A Minute",
    date: "Feb 05, 2026",
    image: "/event/Just_A_Minute.jpg",
    registerUrl: "https://unstop.com/p/just-a-minute-speak-for-a-minute-uphoria-2026-bennett-university-bu-greater-noida-1607240",
  },
  ],

  // ISAC + Castify → Photography
  photography: [
    {
      id: "photo-picture-perfect",
      title: "Picture Perfect",
      date: "Feb 07, 2026",
      image: "/event/Picture_Perfect.jpg",
      registerUrl: "https://unstop.com/p/picture-perfect-photography-competition-uphoria-2026-bennett-university-bu-greater-noida-1607180",
    },
    {
      id: "photo-reel-rush",
      title: "Reel Rush",
      date: "Feb 09, 2026",
      image: "/event/Reel_Rush.jpg",
      registerUrl: "https://unstop.com/p/reel-rush-reel-making-uphoria-2026-bennett-university-bu-greater-noida-1607184",
    },
    {
    id: "photo-uphoria-uncut",
    title: "Uphoria Uncut",
    date: "Feb 10, 2026",
    image: "/event/Uphoria_Uncut.jpg",
    registerUrl: "https://unstop.com/p/uphoria-uncut-vlogging-uphoria-2026-bennett-university-bu-greater-noida-1607306",
  },
  ],
  astronomy: [],
};

export const  getCategoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const getEventsByCategory = (slug: string) => EVENTS_BY_CATEGORY[slug] ?? [];
