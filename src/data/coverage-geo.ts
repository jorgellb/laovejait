export const coverageViewBox = { width: 520, height: 500 } as const;

export const coverageNodes = [
  { slug: "pulpi", x: 424, y: 78, anchor: "end" as const, dy: -12 },
  { slug: "huercal-overa", x: 228, y: 88, anchor: "start" as const, dy: -12 },
  {
    slug: "cuevas-del-almanzora",
    x: 292,
    y: 168,
    anchor: "start" as const,
    dy: -12,
  },
  { slug: "vera", x: 318, y: 222, anchor: "start" as const, dy: -8 },
  { slug: "antas", x: 236, y: 224, anchor: "end" as const, dy: -8 },
  { slug: "garrucha", x: 360, y: 278, anchor: "start" as const, dy: -8 },
  { slug: "los-gallardos", x: 198, y: 292, anchor: "end" as const, dy: 4 },
  { slug: "bedar", x: 168, y: 262, anchor: "end" as const, dy: -10 },
  { slug: "lubrin", x: 96, y: 248, anchor: "start" as const, dy: -12 },
  { slug: "turre", x: 268, y: 310, anchor: "end" as const, dy: 16 },
  { slug: "mojacar", x: 332, y: 322, anchor: "start" as const, dy: 14 },
  { slug: "carboneras", x: 286, y: 430, anchor: "start" as const, dy: -10 },
];

export const landPath =
  "M64 78 L190 42 L310 36 L400 58 L448 86 L472 118 L488 168 L496 228 L482 286 L458 338 L410 392 L352 448 L292 472 L232 458 L168 410 L108 352 L72 278 L56 198 L58 128 Z";

export const coastPath =
  "M448 86 C470 118 486 168 492 214 C496 262 486 308 462 350 C430 404 380 444 316 466 C292 474 268 476 232 458";
