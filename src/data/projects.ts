import { imageUrl } from "@/utils/image";

export type PackageId = "base" | "comfort" | "premium";

export type ProjectLineId = "fjord" | "nord" | "line" | "barn" | "aura" | "tide";

export type ProjectLine = {
  id: ProjectLineId;
  title: string;
  subtitle: string;
  photoHints: string;
  basePricePerM2: number;
};

export type ProjectPackage = {
  id: PackageId;
  title: string;
  subtitle: string;
  priceFrom: number;
  leadTimeWeeks: string;
  includes: string[];
};

export type Project = {
  slug: string;
  lineId: ProjectLineId;
  title: string;
  tagline: string;
  area: number;
  floors: 1 | 2;
  bedrooms: number;
  bathrooms: number;
  size: string;
  images: { src: string; alt: string }[];
  packages: ProjectPackage[];
  highlights: string[];
};

const photoBase = "photorealistic modern frame house in Russia, architectural photography, high detail, no people";

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function pickVariant(slug: string, salt: string, variants: string[]) {
  const idx = hashString(`${slug}:${salt}`) % variants.length;
  return variants[idx];
}

function pickTwoVariants(slug: string, salt: string, variants: string[]) {
  if (variants.length <= 2) return variants.join(", ");
  const h = hashString(`${slug}:${salt}`);
  const a = h % variants.length;
  const step = 1 + ((h >>> 8) % (variants.length - 1));
  const b = (a + step) % variants.length;
  return `${variants[a]}, ${variants[b]}`;
}

export const projectLines: ProjectLine[] = [
  {
    id: "fjord",
    title: "FJORD",
    subtitle: "Компактные дома для дачи и первого ПМЖ",
    photoHints: "compact house, cozy terrace, minimal",
    basePricePerM2: 42000,
  },
  {
    id: "nord",
    title: "NORD",
    subtitle: "Сканди-эстетика, тёплые планировки, много света",
    photoHints: "Scandinavian modern, covered terrace, panoramic glazing, minimal",
    basePricePerM2: 47000,
  },
  {
    id: "line",
    title: "LINE",
    subtitle: "Строгие вытянутые фасады и функциональность без лишнего",
    photoHints: "long facade, minimal, sharp geometry, panoramic glazing",
    basePricePerM2: 50000,
  },
  {
    id: "barn",
    title: "BARN",
    subtitle: "Барнхаусы: высокий потолок, ритм дерева и металла",
    photoHints: "barnhouse, gable roof, tall facade, black metal accents",
    basePricePerM2: 52000,
  },
  {
    id: "aura",
    title: "AURA",
    subtitle: "Семейные двухэтажные дома, двойной свет и террасы",
    photoHints: "two-storey, double-height glazing, terrace, family home",
    basePricePerM2: 54000,
  },
  {
    id: "tide",
    title: "TIDE",
    subtitle: "Премиум-линейка: большие площади, мастер-зоны и панорамы",
    photoHints: "premium, large glazing, modern, refined details",
    basePricePerM2: 60000,
  },
];

export function getProjectLine(id: ProjectLineId) {
  return projectLines.find((l) => l.id === id);
}

function roundTo(value: number, step: number) {
  return Math.round(value / step) * step;
}

function leadTime(area: number, floors: 1 | 2, tier: PackageId) {
  const base = (floors === 2 ? 9 : 7) + (area >= 120 ? 2 : area >= 90 ? 1 : 0);
  const add = tier === "base" ? 0 : tier === "comfort" ? 2 : 4;
  const min = base + add;
  const max = min + 2;
  return `${min}–${max} недель`;
}

function packagesFor(area: number, floors: 1 | 2, basePricePerM2: number): ProjectPackage[] {
  const base = roundTo(area * basePricePerM2, 10000);
  const comfort = roundTo(base * 1.18, 10000);
  const premium = roundTo(base * 1.38, 10000);

  return [
    {
      id: "base",
      title: "База",
      subtitle: "Тёплый контур + кровля",
      priceFrom: base,
      leadTimeWeeks: leadTime(area, floors, "base"),
      includes: ["Фундамент (подбор)", "Каркас и утепление", "Кровля", "Окна и двери"],
    },
    {
      id: "comfort",
      title: "Комфорт",
      subtitle: "Инженерия + черновая отделка",
      priceFrom: comfort,
      leadTimeWeeks: leadTime(area, floors, "comfort"),
      includes: ["Электрика и сантехника", "Черновая отделка", "Тёплый пол (опция)", "Вентиляция (база)"],
    },
    {
      id: "premium",
      title: "Премиум",
      subtitle: "Под ключ с интерьером",
      priceFrom: premium,
      leadTimeWeeks: leadTime(area, floors, "premium"),
      includes: ["Чистовая отделка", "Санузел под ключ", "Кухонная зона (база)", "Комплектация материалами"],
    },
  ];
}

function makeProject(input: Omit<Project, "images" | "packages">): Project {
  const line = getProjectLine(input.lineId);
  const angles = [
    "front three-quarter view",
    "rear three-quarter view",
    "low angle wide shot",
    "high angle drone view",
    "side perspective view",
    "corner view with terrace in foreground",
    "street level view with driveway",
    "garden view with landscaping",
    "close-up facade and window corner",
    "wide establishing shot from the plot entrance",
    "long facade perspective shot",
    "diagonal view emphasizing roofline",
    "near terrace seating perspective",
    "from under the entrance canopy looking outward",
    "framed through birch trees in foreground",
    "from the edge of snow path toward the facade",
    "cinematic wide shot, 24mm lens",
  ];
  const times = [
    "golden hour sunlight",
    "overcast soft daylight",
    "winter blue hour with warm interior lights",
    "clear morning light",
    "sunset with long shadows",
    "early autumn warm light",
    "bright midday with crisp shadows",
    "foggy morning, soft diffused light",
    "after snowfall, sparkling highlights",
    "late afternoon, warm low sun",
    "rainy day, wet surfaces reflections",
    "spring morning, fresh green tones",
    "cold clear winter noon",
    "evening twilight, interior glow",
    "calm cloudy day, minimal contrast",
    "sunrise with mild haze",
    "moonlit night exterior, subtle light",
    "stormy sky, dramatic clouds",
    "white sky studio-like daylight",
  ];
  const environments = [
    "pine forest background",
    "snowy landscape",
    "lakeside environment",
    "suburban plot with minimal fencing",
    "birch trees background",
    "rural field background",
    "dense spruce forest edge",
    "open meadow with low grass",
    "modern cottage settlement, clean road",
    "minimal landscaping with stones and gravel",
    "garden with young trees and shrubs",
    "quiet village street, distant houses",
    "slight hillside plot, steps and retaining wall",
    "near river, reeds and calm water",
    "winter forest clearing",
    "dry autumn grass and yellow trees",
    "spring birch grove",
    "snowy driveway with tire tracks",
    "larch forest background",
    "flat plot with minimal fencing and gate",
    "northern taiga background",
  ];
  const facades = [
    "natural wood facade",
    "dark stained wood facade",
    "light Scandinavian wood facade",
    "combination of wood and dark metal panels",
    "vertical wood slats facade",
    "minimalist facade with black accents",
    "wood facade with contrasting white plaster sections",
    "charcoal facade with warm wood accents",
    "light facade with graphite window frames",
    "thermowood facade with thin black trims",
    "horizontal timber cladding with rhythmic seams",
    "mixed materials: wood, metal, and stone plinth",
    "clean white facade with wood soffits",
    "micro-rib metal panels with wood inserts",
    "natural larch cladding, matte finish",
    "dark facade with bronze-toned wood accents",
    "minimal facade with recessed entrance",
  ];
  const roofs = [
    "black standing seam metal roof",
    "dark matte metal roof",
    "graphite metal roof with sharp edges",
    "dark roof with hidden gutters",
    "minimal gable roof",
    "flat-ish modern roofline",
    "asymmetric gable roof",
    "shed roof with clean overhangs",
    "gable roof with deep eaves",
    "cross gable roof with strong geometry",
    "low-pitch roofline, modern",
    "tall gable roof for barnhouse",
    "roof with snow guards and clean lines",
    "minimal roofline with integrated gutters",
    "dark roof with slim chimney",
    "gable roof with panoramic ridge window",
    "roofline emphasizing long facade",
    "steep roofline, Nordic style",
    "roof with skylight windows",
  ];
  const structures = [
    "rectangular plan",
    "L-shaped plan",
    "T-shaped plan",
    "with projecting terrace volume",
    "with recessed entrance patio",
    "with bay window volume",
    "with separate boiler room volume",
    "with integrated pergola terrace",
    "with carport volume",
    "with covered porch and storage",
    "with panoramic corner glazing volume",
    "compact footprint, efficient plan",
    "elongated plan emphasizing the long facade",
    "symmetrical facade, minimal",
    "asymmetrical facade composition",
    "two-storey volume with double-height living room",
    "barnhouse silhouette, tall central gable",
    "with cantilevered canopy",
    "with small balcony over terrace",
    "with winter garden glazing",
    "with stepped facade volumes",
    "with a warm entrance vestibule",
    "with large terrace deck",
  ];
  const signatures = [
    "distinctive black framed panoramic windows",
    "warm interior lights visible through glazing",
    "minimalist entrance canopy with linear lights",
    "wooden terrace deck with simple outdoor furniture",
    "single slim chimney pipe detail",
    "vertical slats accent wall near entrance",
    "corner glazing emphasizing living room",
    "covered terrace with wooden beams",
    "stone plinth detail at base of facade",
    "black metal gutters and downspouts detail",
    "hidden recessed entrance with warm lighting",
    "narrow clerestory window band under roofline",
    "two-tone facade with clear separation",
    "soft landscape lighting along path",
    "clean gravel driveway with minimal plants",
    "birch trees framing the house",
    "snow on roof edges, realistic winter",
    "subtle reflection on window glass, realistic",
    "high detail timber texture, matte finish",
    "modern steps to entrance, minimalist",
    "pergola shadow pattern on terrace",
    "large sliding glass doors to terrace",
    "wooden bench integrated near entrance",
    "minimal fence and gate in background",
    "roof snow guards detail",
    "architectural photo color grading, editorial",
    "natural materials, calm tones",
    "unique composition, not similar to other houses",
    "design identity code, project-specific",
  ];
  const lens = [
    "24mm lens",
    "28mm lens",
    "35mm lens",
    "50mm lens",
    "cinematic lens, shallow depth of field",
    "tilt-shift architectural lens",
    "clean sharp focus, deep depth of field",
    "editorial architectural photography",
    "minimal post-processing, realistic",
    "high dynamic range, realistic",
    "soft film grain, editorial",
    "crisp contrast, magazine style",
    "muted tones, Scandinavian grading",
  ];

  const exteriorPrompt = [
    photoBase,
    line?.photoHints,
    input.floors === 2 ? "two-storey" : "single-storey",
    `project name ${input.title}`,
    `area ${input.area} sqm`,
    pickVariant(input.slug, "angle", angles),
    pickVariant(input.slug, "time", times),
    pickVariant(input.slug, "env", environments),
    pickVariant(input.slug, "facade", facades),
    pickVariant(input.slug, "roof", roofs),
    pickVariant(input.slug, "structure", structures),
    pickTwoVariants(input.slug, "signature", signatures),
    pickVariant(input.slug, "lens", lens),
    "wide angle",
  ]
    .filter(Boolean)
    .join(", ");

  const planStyles = [
    "black lines on warm paper texture",
    "clean blueprint style on light grid paper",
    "minimalist plan on white background, soft shadow",
    "technical plan on kraft paper, subtle noise",
    "monochrome architectural plan, high contrast",
    "architectural plan with light annotation blocks",
    "plan drawing on slightly textured off-white paper",
    "precise technical drawing, thin lines",
    "architectural plan, magazine editorial layout",
    "plan drawing with room labels in Russian",
    "plan drawing, minimalist, no decorations",
    "technical plan, crisp lines, clean",
    "plan on beige paper, subtle grain",
  ];
  const planPrompt = [
    "architectural floor plan",
    input.floors === 2 ? "two floors" : "single floor",
    `${input.area} square meters`,
    pickVariant(input.slug, "planStyle", planStyles),
    "russian labels",
    `project name ${input.title}`,
  ].join(", ");

  return {
    ...input,
    images: [
      {
        src: imageUrl(exteriorPrompt, "landscape_16_9"),
        alt: `Каркасный дом ${input.title} — экстерьер`,
      },
      {
        src: imageUrl(planPrompt, "landscape_16_9"),
        alt: `Планировка ${input.title}`,
      },
    ],
    packages: packagesFor(input.area, input.floors, line?.basePricePerM2 ?? 50000),
  };
}

export const projects: Project[] = [
  makeProject({
    slug: "fjord-58",
    lineId: "fjord",
    title: "ФЬОРД 58",
    tagline: "Лёгкий дом для дачи: две спальни и большая кухня-гостиная",
    area: 58,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    size: "8.6 × 7.2 м",
    highlights: ["Быстрое строительство", "Тёплый контур", "Кухня-гостиная 24+ м²"],
  }),
  makeProject({
    slug: "fjord-68",
    lineId: "fjord",
    title: "ФЬОРД 68",
    tagline: "Компактный дом с кладовой и террасой для выходных и сезона",
    area: 68,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    size: "9.2 × 7.6 м",
    highlights: ["Терраса", "Кладовая", "Панорамное окно"],
  }),
  makeProject({
    slug: "fjord-72",
    lineId: "fjord",
    title: "ФЬОРД 72",
    tagline: "Дом для дачи с отдельной котельной и удобной планировкой без потерь",
    area: 72,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    size: "9.6 × 7.8 м",
    highlights: ["Отдельная котельная", "Кухня-гостиная 26+ м²", "Терраса"],
  }),
  makeProject({
    slug: "fjord-76",
    lineId: "fjord",
    title: "ФЬОРД 76",
    tagline: "Компактный дом для дачи: быстро, тепло, честно по смете",
    area: 76,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    size: "9.4 × 8.2 м",
    highlights: ["Быстрый монтаж", "Тёплый контур", "Удобная кухня-гостиная"],
  }),
  makeProject({
    slug: "fjord-84",
    lineId: "fjord",
    title: "ФЬОРД 84",
    tagline: "Дом для ПМЖ: 3 спальни и светлая гостиная",
    area: 84,
    floors: 1,
    bedrooms: 3,
    bathrooms: 1,
    size: "11.2 × 8.0 м",
    highlights: ["3 спальни", "Отдельная котельная", "Панорамная гостиная"],
  }),
  makeProject({
    slug: "fjord-90",
    lineId: "fjord",
    title: "ФЬОРД 90",
    tagline: "Дом с кабинетом и просторной террасой для семейных сценариев",
    area: 90,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "12.0 × 8.2 м",
    highlights: ["2 санузла", "Кабинет", "Терраса"],
  }),

  makeProject({
    slug: "nord-86",
    lineId: "nord",
    title: "НОРД 86",
    tagline: "Тёплый дом с окнами в пол и террасой — без лишних коридоров",
    area: 86,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    size: "10.2 × 9.0 м",
    highlights: ["Окна в пол", "Терраса", "Кухня-гостиная 28+ м²"],
  }),
  makeProject({
    slug: "nord-92",
    lineId: "nord",
    title: "НОРД 92",
    tagline: "Тёплый одноэтажный дом для ПМЖ с террасой и большим остеклением",
    area: 92,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    size: "10.8 × 9.2 м",
    highlights: ["Терраса 18 м²", "Окна в пол", "Кухня-гостиная 30+ м²"],
  }),
  makeProject({
    slug: "nord-98",
    lineId: "nord",
    title: "НОРД 98",
    tagline: "Дом с мастер-спальней и тихой приватной зоной",
    area: 98,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "12.4 × 8.4 м",
    highlights: ["Мастер-спальня", "2 санузла", "Нишы хранения"],
  }),
  makeProject({
    slug: "nord-104",
    lineId: "nord",
    title: "НОРД 104",
    tagline: "Светлая гостиная с вторым светом и большой кухней",
    area: 104,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "12.8 × 9.0 м",
    highlights: ["Большое остекление", "2 санузла", "Котельная"],
  }),
  makeProject({
    slug: "nord-112",
    lineId: "nord",
    title: "НОРД 112",
    tagline: "Дом для семьи: 3 спальни, кабинет и терраса для летних ужинов",
    area: 112,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "13.6 × 9.4 м",
    highlights: ["Кабинет", "Терраса", "Кухня-гостиная 34+ м²"],
  }),
  makeProject({
    slug: "nord-120",
    lineId: "nord",
    title: "НОРД 120",
    tagline: "Сканди-дом с мастер-зоной, большим остеклением и тихой спальней",
    area: 120,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "14.6 × 9.8 м",
    highlights: ["Мастер-зона", "Большое остекление", "2 санузла"],
  }),

  makeProject({
    slug: "line-108",
    lineId: "line",
    title: "ЛАЙН 108",
    tagline: "Функциональная планировка: 3 спальни и строгий фасад",
    area: 108,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "13.8 × 8.2 м",
    highlights: ["Строгая геометрия", "2 санузла", "Скрытые хранения"],
  }),
  makeProject({
    slug: "line-118",
    lineId: "line",
    title: "ЛАЙН 118",
    tagline: "Строгий дом с мастер-спальней и кабинетом — без лишнего",
    area: 118,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "14.2 × 9.4 м",
    highlights: ["Мастер-спальня", "2 санузла", "Кабинет/детская"],
  }),
  makeProject({
    slug: "line-126",
    lineId: "line",
    title: "ЛАЙН 126",
    tagline: "Большая кухня-гостиная и приватная спальня с гардеробом",
    area: 126,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "15.6 × 9.0 м",
    highlights: ["Гардероб", "Панорамная гостиная", "Терраса"],
  }),
  makeProject({
    slug: "line-132",
    lineId: "line",
    title: "ЛАЙН 132",
    tagline: "Дом с мастер-зоной и кабинетным блоком для удалёнки",
    area: 132,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "16.2 × 9.2 м",
    highlights: ["Мастер-зона", "Кабинет", "2 санузла"],
  }),
  makeProject({
    slug: "line-142",
    lineId: "line",
    title: "ЛАЙН 142",
    tagline: "Широкий дом с отдельной гостевой и тёплой входной группой",
    area: 142,
    floors: 1,
    bedrooms: 4,
    bathrooms: 2,
    size: "17.6 × 9.6 м",
    highlights: ["Гостевая спальня", "Тамбур", "Котельная"],
  }),
  makeProject({
    slug: "line-150",
    lineId: "line",
    title: "ЛАЙН 150",
    tagline: "Дом с большой кухней-гостиной и отдельной мастер-зоной для ПМЖ",
    area: 150,
    floors: 1,
    bedrooms: 4,
    bathrooms: 2,
    size: "18.4 × 9.8 м",
    highlights: ["Мастер-зона", "Большая гостиная", "Кладовая"],
  }),

  makeProject({
    slug: "barn-96",
    lineId: "barn",
    title: "БАРН 96",
    tagline: "Барнхаус с высоким потолком и террасой — эффектный и простой",
    area: 96,
    floors: 1,
    bedrooms: 2,
    bathrooms: 1,
    size: "10.8 × 9.2 м",
    highlights: ["Высокий потолок", "Терраса", "Панорамные окна"],
  }),
  makeProject({
    slug: "barn-110",
    lineId: "barn",
    title: "БАРН 110",
    tagline: "Дом с мастер-спальней и второй ванной — комфортный барн",
    area: 110,
    floors: 1,
    bedrooms: 3,
    bathrooms: 2,
    size: "12.6 × 9.4 м",
    highlights: ["Мастер-спальня", "2 санузла", "Котельная"],
  }),
  makeProject({
    slug: "barn-128",
    lineId: "barn",
    title: "БАРН 128",
    tagline: "Барнхаус с антресолью и акцентным остеклением",
    area: 128,
    floors: 2,
    bedrooms: 3,
    bathrooms: 2,
    size: "9.8 × 9.2 м",
    highlights: ["Антресоль", "Двойной свет", "Панорама"],
  }),
  makeProject({
    slug: "barn-144",
    lineId: "barn",
    title: "БАРН 144",
    tagline: "Семейный барн: 4 спальни и просторная гостиная",
    area: 144,
    floors: 2,
    bedrooms: 4,
    bathrooms: 2,
    size: "10.6 × 9.6 м",
    highlights: ["4 спальни", "2 санузла", "Большая гостиная"],
  }),
  makeProject({
    slug: "barn-160",
    lineId: "barn",
    title: "БАРН 160",
    tagline: "Барнхаус с мастер-зоной и отдельной кладовой/постирочной",
    area: 160,
    floors: 2,
    bedrooms: 4,
    bathrooms: 3,
    size: "11.2 × 10.0 м",
    highlights: ["Постирочная", "Мастер-зона", "3 санузла"],
  }),
  makeProject({
    slug: "barn-176",
    lineId: "barn",
    title: "БАРН 176",
    tagline: "Барн для большой семьи: 5 комнат, мастер-блок и много света",
    area: 176,
    floors: 2,
    bedrooms: 5,
    bathrooms: 3,
    size: "12.0 × 10.4 м",
    highlights: ["5 спален", "Мастер-блок", "3 санузла"],
  }),

  makeProject({
    slug: "aura-134",
    lineId: "aura",
    title: "АУРА 134",
    tagline: "Двухэтажный дом с двойным светом и террасой для семьи",
    area: 134,
    floors: 2,
    bedrooms: 4,
    bathrooms: 2,
    size: "9.6 × 9.2 м",
    highlights: ["Двойной свет", "4 спальни", "Лестница с окном"],
  }),
  makeProject({
    slug: "aura-148",
    lineId: "aura",
    title: "АУРА 148",
    tagline: "Дом с мастер-спальней, кабинетом и большой кухней-гостиной",
    area: 148,
    floors: 2,
    bedrooms: 4,
    bathrooms: 3,
    size: "10.2 × 9.2 м",
    highlights: ["Мастер-спальня", "Кабинет", "3 санузла"],
  }),
  makeProject({
    slug: "aura-156",
    lineId: "aura",
    title: "АУРА 156",
    tagline: "Семейный дом: отдельная гостевая и просторная терраса",
    area: 156,
    floors: 2,
    bedrooms: 4,
    bathrooms: 2,
    size: "10.8 × 9.6 м",
    highlights: ["Гостевая", "Терраса", "Панорамная гостиная"],
  }),
  makeProject({
    slug: "aura-162",
    lineId: "aura",
    title: "АУРА 162",
    tagline: "Дом с большой прихожей, постирочной и кладовой",
    area: 162,
    floors: 2,
    bedrooms: 4,
    bathrooms: 3,
    size: "11.0 × 9.8 м",
    highlights: ["Постирочная", "Кладовая", "3 санузла"],
  }),
  makeProject({
    slug: "aura-172",
    lineId: "aura",
    title: "АУРА 172",
    tagline: "Дом для большой семьи: 5 комнат и умная приватная зона",
    area: 172,
    floors: 2,
    bedrooms: 5,
    bathrooms: 3,
    size: "11.6 × 10.2 м",
    highlights: ["5 спален", "3 санузла", "Мастер-зона"],
  }),
  makeProject({
    slug: "aura-184",
    lineId: "aura",
    title: "АУРА 184",
    tagline: "Семейный дом с гостевой, кабинетом и большой террасой",
    area: 184,
    floors: 2,
    bedrooms: 5,
    bathrooms: 3,
    size: "12.2 × 10.4 м",
    highlights: ["Гостевая", "Кабинет", "Терраса"],
  }),

  makeProject({
    slug: "tide-156",
    lineId: "tide",
    title: "ТАЙД 156",
    tagline: "Дом с большой кухней-гостиной и отдельной мастер-зоной",
    area: 156,
    floors: 2,
    bedrooms: 4,
    bathrooms: 3,
    size: "10.4 × 10.0 м",
    highlights: ["3 санузла", "Мастер-зона", "Панорамная гостиная"],
  }),
  makeProject({
    slug: "tide-168",
    lineId: "tide",
    title: "ТАЙД 168",
    tagline: "Премиум-дом с кабинетом, кладовой и панорамной гостиной",
    area: 168,
    floors: 2,
    bedrooms: 4,
    bathrooms: 3,
    size: "11.0 × 10.2 м",
    highlights: ["Кабинет", "Кладовая", "Панорама"],
  }),
  makeProject({
    slug: "tide-182",
    lineId: "tide",
    title: "ТАЙД 182",
    tagline: "Дом с мастер-блоком, гостевой и большим остеклением",
    area: 182,
    floors: 2,
    bedrooms: 5,
    bathrooms: 3,
    size: "11.4 × 10.6 м",
    highlights: ["Гостевая", "Мастер-блок", "Панорамные окна"],
  }),
  makeProject({
    slug: "tide-196",
    lineId: "tide",
    title: "ТАЙД 196",
    tagline: "Большой дом: 5 спален, постирочная и отдельная кладовая",
    area: 196,
    floors: 2,
    bedrooms: 5,
    bathrooms: 4,
    size: "12.0 × 10.8 м",
    highlights: ["Постирочная", "4 санузла", "Большая гостиная"],
  }),
  makeProject({
    slug: "tide-212",
    lineId: "tide",
    title: "ТАЙД 212",
    tagline: "Премиум-планировка с мастер-зоной и просторной террасой",
    area: 212,
    floors: 2,
    bedrooms: 5,
    bathrooms: 4,
    size: "12.6 × 11.0 м",
    highlights: ["Терраса", "Мастер-зона", "4 санузла"],
  }),
  makeProject({
    slug: "tide-228",
    lineId: "tide",
    title: "ТАЙД 228",
    tagline: "Премиум-дом с мастер-этажом, кабинетом и большой панорамной гостиной",
    area: 228,
    floors: 2,
    bedrooms: 5,
    bathrooms: 4,
    size: "13.2 × 11.4 м",
    highlights: ["Панорамная гостиная", "Кабинет", "4 санузла"],
  }),
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
