export type SpecRow = {
  model: string;
  diameter: string;
  gauge: string;
  feeder: string;
  materials?: string;
};

export type Product = {
  id: string;
  name: string;
  category: Category;
  summary: string;
  detail: string;
  specs?: SpecRow[];
  variants?: string[];
  art: ArtKind;
};

export type Category =
  | "Single Jersey"
  | "Double Jersey"
  | "Jacquard"
  | "Speciality"
  | "Components";

export const CATEGORIES: ("All Products" | Category)[] = [
  "All Products",
  "Single Jersey",
  "Double Jersey",
  "Jacquard",
  "Speciality",
  "Components",
];

export type ArtKind =
  | "fleece"
  | "jersey"
  | "jersey-open"
  | "double-open"
  | "jacquard"
  | "jacquard-double"
  | "supreme"
  | "unt"
  | "spares";

const SINGLE_JERSEY_VARIANTS = [
  "High Speed Single Jersey Knitting Machine",
  "Single Jersey Terry (Loop Pile) Knitting Machine",
  "Single Jersey Three-Thread Fleece Knitting Machine",
  "Open-Width Single Jersey Knitting Machine",
  "Single Knit Computerized Jacquard Knitting Machine",
  "4/6 Color Single Knit Striper Knitting Machine",
  "4/6 Color Single Knit Striper Jacquard Knitting Machine",
];

const DOUBLE_JERSEY_VARIANTS = [
  "High Speed Rib Knitting Machine",
  "High Speed Interlock Knitting Machine",
  "Computerized Electronic Jacquard Double Knitting Machine",
  "High Speed Transfer Rib Knitting Machine",
];

export const PRODUCTS: Product[] = [
  {
    id: "poly-cover-fleece",
    name: "Poly Cover Fleece Circular Knitting Machine",
    category: "Speciality",
    summary:
      "Engineered for poly cover and fleece fabrics, producing plush loop-pile surfaces for blankets, loungewear and winter knits.",
    detail:
      "The UNT-3DGF poly cover fleece platform knits plush, loop-pile surfaces used in poly cover fleece blankets, loungewear and cold-weather apparel. The same platform covers plain single jersey and rib structures, with stable loop formation at production speeds and accessible cleaning between fabric lots.",
    specs: [
      { model: "UNT-3DGF Poly Cover Fleece", diameter: "26″–36″", gauge: "12–24 GG", feeder: "3–3.2 F" },
      { model: "Single Jersey", diameter: "8″–60″", gauge: "8–32 GG", feeder: "3–6 F" },
      { model: "RIB", diameter: "16″–50″", gauge: "8–24 GG", feeder: "1.8–2 F" },
    ],
    variants: [
      "High Speed Jersey Knitting Machine",
      "Single Jersey Terry (Loop Pile) Knitting Machine",
      "Single Jersey Three-Thread Fleece Knitting Machine",
      "Open-Width Single Jersey Knitting Machine",
      "Single Knit Computerized Jacquard Knitting Machine",
      "4/6 Color Knit Striper Knitting Machine",
      "4/6 Color Single Knit Striper Jacquard Knitting Machine",
    ],
    art: "fleece",
  },
  {
    id: "single-jersey",
    name: "Single Jersey Circular Knitting Machine",
    category: "Single Jersey",
    summary:
      "The workhorse of circular knitting — a proven machine for high-volume plain single jersey production across apparel and general fabric programs.",
    detail:
      "A cast-iron frame built on proven knitting principles keeps the structure firm and deformation-free over years of production. The oil-soaked drive runs quietly and durably, and strong interchangeability means the same head can be converted to terry (loop pile) or fleece duty by changing parts. Cams are made from imported alloy tool steel, ground on CNC machining centres for a smooth needle track at high speed, while the centre ascending-and-descending system adjusts fabric weight precisely and simply.",
    specs: [
      {
        model: "UNT-S Series Single Jersey",
        diameter: "10″–44″",
        gauge: "7–38 G",
        feeder: "30–264 F",
      },
    ],
    variants: SINGLE_JERSEY_VARIANTS,
    art: "jersey",
  },
  {
    id: "open-width-single-jersey",
    name: "Open Width Single Jersey Circular Knitting Machine",
    category: "Single Jersey",
    summary:
      "Knits single jersey in open-width form, minimising curling and easing downstream finishing, dyeing and inspection.",
    detail:
      "A non-frame structure keeps the machine compact, light and stable in operation. The frame-type opening uses an electric circular knife with a buffer shock absorber to handle high-speed production, strong inertia and rolling-machine parking — extending equipment life. Synchronous rolling keeps fabric tension even across the width, preventing corrugation as the cloth leaves the machine flat and edge-curl free.",
    specs: [
      {
        model: "UNT-S Series Open Width Single Jersey",
        diameter: "30″–38″",
        gauge: "24–40 G",
        feeder: "90–114 F",
        materials: "Cotton, chemical fibre, blended yarn, silk and wool",
      },
    ],
    variants: SINGLE_JERSEY_VARIANTS,
    art: "jersey-open",
  },
  {
    id: "open-width-double-jersey",
    name: "Open Width Double Jersey Circular Knitting Machine",
    category: "Double Jersey",
    summary:
      "Double jersey interlock and rib structures taken up in open-width form for stable, curl-free finishing.",
    detail:
      "The UNT-D series open-width double jersey machine shares the advantages of the proven UNT-D double circular platform. A new cam design meets the requirements of a wide variety of fabrics while keeping knitting movement smooth. The electric circular knife opening with buffer shock absorber and synchronous rolling keeps tension even and the fabric corrugation-free from machine to finishing.",
    specs: [
      {
        model: "UNT-D Series Open Width Double Jersey",
        diameter: "30″–38″",
        gauge: "24–42 G",
        feeder: "54–84 F",
        materials: "Cotton, chemical fibre, blended yarn, silk and wool",
      },
    ],
    variants: DOUBLE_JERSEY_VARIANTS,
    art: "double-open",
  },
  {
    id: "single-jersey-jacquard",
    name: "Single Jersey Full Computerized Jacquard Knitting Machine",
    category: "Jacquard",
    summary:
      "Full computerized needle selection on a single jersey platform for engineered colour, tuck and float patterns.",
    detail:
      "Computerized actuators select needles on the cylinder in three positions — knit, tuck and miss — weaving jacquard for a wide range of designs, including complicated structures handled by the computerized fleuron preparatory system. The control system pairs advanced micro-processing with a finger-touch LCD that is compact and simple to operate. No special drafting software is needed: designs from standard drawing packages are colour-tidied, converted through the WAC/DESIGNER software and loaded by USB — patterns can be changed in minutes.",
    art: "jacquard",
  },
  {
    id: "double-jersey-jacquard",
    name: "Double Jersey Full Computerized Jacquard Knitting Machine",
    category: "Jacquard",
    summary:
      "Combines double jersey stability with full computerized jacquard selection for patterned double-knit fabrics.",
    detail:
      "Computerized actuators select needles on the cylinder in three steps — knit, tuck and miss — while the computerized fleuron preparatory system converts complicated structures and designs into control instructions that load from USB, saving significant time on pattern changes. The advanced WAC actuator control system runs stably with simple operation and easy maintenance, and the professionally designed cam system delivers few broken needles at high speed.",
    specs: [
      {
        model: "UNT-DJ3W Double Jersey Full Computerized Jacquard",
        diameter: "30″–38″",
        gauge: "18–28 G",
        feeder: "54–72 F",
      },
      {
        model: "UNT-DTRJ3W Double Jersey Transfer Rib Jacquard",
        diameter: "30″–38″",
        gauge: "18–28 G",
        feeder: "54–72 F",
      },
    ],
    variants: DOUBLE_JERSEY_VARIANTS,
    art: "jacquard-double",
  },
  {
    id: "supreme-double-jersey",
    name: "Supreme Double Jersey Circular Knitting Machine",
    category: "Double Jersey",
    summary:
      "A heavy-gauge double jersey machine for supreme and interlock class fabrics, built for stable, high-quality cloth over long runs.",
    detail:
      "Top and bottom gears use oil-soaking to reduce abrasion and noise while improving precision and service life. The redesigned frame moves the dial cam box base and sleeve simultaneously, making needle tolerance and top-to-bottom clearance adjustment more exact and simpler. A genuinely multifunctional machine — two cam tracks in the dial and four in the cylinder — where changing the cam arrangement alters the double structure to meet changing market needs.",
    specs: [
      {
        model: "UNT-D Series Supreme Double Jersey",
        diameter: "34″",
        gauge: "28–36 G",
        feeder: "84 F",
        materials: "Cotton, chemical fibre, blended yarn, silk and wool",
      },
      {
        model: "UNT-D Series Supreme Double Jersey",
        diameter: "34″",
        gauge: "28–40 G",
        feeder: "96 F",
        materials: "Cotton, chemical fibre, blended yarn, silk and wool",
      },
      {
        model: "UNT-D Series Supreme Double Jersey",
        diameter: "34″",
        gauge: "28–40 G",
        feeder: "108 F",
        materials: "Cotton, chemical fibre, blended yarn, silk and wool",
      },
    ],
    variants: DOUBLE_JERSEY_VARIANTS,
    art: "supreme",
  },
  {
    id: "unt-s-series",
    name: "UNT-S Series Single Jersey Circular Knitting Machine",
    category: "Single Jersey",
    summary:
      "A refined single jersey series focused on dependable, straightforward production and easy serviceability.",
    detail:
      "The UNT-S series is the dependable single jersey platform behind much of the range — a practical choice for mills standardising on proven, easy-to-service equipment. Share your target fabric, gauge and diameter and we will confirm the right configuration.",
    specs: [
      { model: "UNT-3DGF Poly Cover Fleece", diameter: "26″–36″", gauge: "12–24 GG", feeder: "3–3.2 F" },
      { model: "Single Jersey", diameter: "8″–60″", gauge: "8–32 GG", feeder: "3–6 F" },
      { model: "RIB", diameter: "16″–50″", gauge: "8–24 GG", feeder: "1.8–2 F" },
    ],
    variants: SINGLE_JERSEY_VARIANTS,
    art: "unt",
  },
  {
    id: "spares",
    name: "Circular Knitting Machine Spares",
    category: "Components",
    summary:
      "Cylinders, cams, needles, sinkers and other components to keep your knitting machines running.",
    detail:
      "Keep machines running with cylinders, dial parts, cams, needles, sinkers and other wearing components. Branded accessories are available alongside the machines we supply. Share your machine details and we will help match the right part.",
    art: "spares",
  },
];
