// Alle Texte der Website an einem Ort – hier anpassen.

// Bilder liegen in public/images. Der basePath (z. B. /thunenglish auf GitHub Pages)
// wird vorangestellt, weil <img> ihn nicht automatisch ergänzt.
const img = (file: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/${file}`;

// Öffentliche Adresse der Website (ohne abschliessenden Slash), wird in next.config.ts bestimmt.
// Für eine eigene Domain in Vercel NEXT_PUBLIC_SITE_URL setzen, z. B. https://englisch-thun.ch
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site = {
  name: "English Language Academy by Dr. Berger",
  title: "Englischkurse in Thun bei Dr. Berger | Kostenlose Probestunde",
  description:
    "English Language Academy by Dr. Berger, PhD: Englischkurse in Thun und online – Konversationsclub, Allgemeines Englisch und Akademisches Englisch für alle Niveaus. Die erste Lektion ist gratis.",
};

// Suchbegriffe für Google & Co. (Deutsch, so wie in Thun gesucht wird)
export const seoKeywords = [
  "Englisch lernen Thun",
  "Englischkurs Thun",
  "Englischunterricht Thun",
  "Englischkurse Bern",
  "Englisch lernen Bern",
  "Englisch Privatunterricht Thun",
  "Englisch Einzelunterricht",
  "Englisch Gruppenkurse",
  "Englisch Konversationskurs",
  "Englisch sprechen lernen",
  "Englisch Grammatik Kurs",
  "Englisch Intensivkurs",
  "Englisch für Erwachsene",
  "Englischunterricht in kleinen Gruppen",
  "Englisch Konversation Thun",
  "Englisch Sprachkurs Thun",
  "Englischkurse im Kanton Bern",
  "Englischkurse vor Ort",
  "Englischkurse online",
  "Englischunterricht online Schweiz",
  "Akademisches Englisch",
];

export const images = {
  hero: img("hero-thun.avif"),
  table: img("table.avif"),
  portrait: img("portrait.avif"),
  event: img("event.avif"),
};

export const contact = {
  email: "info.thunenglish@gmail.com",
  street: "Panoramastrasse 3",
  city: "3600 Thun, Schweiz",
};

export const nav = [
  { href: "#ansatz", label: "Unser Ansatz" },
  { href: "#kurse", label: "Kurse & Preise" },
  { href: "#rabatte", label: "Rabatte" },
  { href: "#ueber", label: "Über uns" },
  { href: "#kontakt", label: "Kontakt" },
];

export const pillars = [
  {
    title: "Akademische Qualität",
    text: "Ein fundiertes Lernkonzept, das intellektuelle Entwicklung, sprachliche Präzision und nachhaltigen Lernerfolg in den Mittelpunkt stellt.",
  },
  {
    title: "Flexibles Lernkonzept",
    text: "Ob im Einzelunterricht oder in der Gruppe – unsere Lernangebote orientieren sich an Ihren persönlichen Zielen, Ihrem Sprachniveau und Ihren Bedürfnissen.",
  },
  {
    title: "Souveräne Kommunikation",
    text: "Entwickeln Sie praktische Englischkenntnisse für den Alltag und lernen Sie, sich im internationalen Umfeld sicher und selbstbewusst auszudrücken.",
  },
];

export type Course = {
  title: string;
  text: string;
  unit: string;
  prices: { group: { online: number; onsite: number }; single: { online: number; onsite: number } };
  singleLabel: string;
  duration: string;
  levels: string;
};

export const courses: Course[] = [
  {
    title: "Englisch-Konversationsclub",
    text: "Erweitern Sie Ihren Wortschatz, bringen Sie Ihre eigenen Gedanken und Meinungen zum Ausdruck und gewinnen Sie durch anregende Gespräche mehr Sicherheit und Sprachgefühl.",
    unit: "pro Stunde",
    prices: { group: { online: 15, onsite: 25 }, single: { online: 20, onsite: 45 } },
    singleLabel: "Konversationstraining (Einzel)",
    duration: "3 Monate, 1 Termin pro Woche",
    levels: "A2 bis C1",
  },
  {
    title: "Allgemeines Englisch",
    text: "Lernen Sie, sich sicher auszudrücken, Gespräche zu führen und Englisch mit mehr Selbstvertrauen in verschiedenen Lebenssituationen anzuwenden.",
    unit: "pro 1,5 Stunden",
    prices: { group: { online: 20, onsite: 30 }, single: { online: 25, onsite: 55 } },
    singleLabel: "Einzelunterricht",
    duration: "3 Monate mit 2 Terminen oder 6 Monate mit 1 Termin pro Woche",
    levels: "A1 bis C1",
  },
  {
    title: "Akademisches Englisch & Grammatik-Intensivkurs",
    text: "Entwickeln Sie Ihre Englischkenntnisse für den akademischen Erfolg – vom klaren und strukturierten Schreiben über kritisches Lesen bis hin zu überzeugenden Präsentationen.",
    unit: "pro 1,5 Stunden",
    prices: { group: { online: 20, onsite: 30 }, single: { online: 25, onsite: 55 } },
    singleLabel: "Einzelunterricht",
    duration: "3 Monate mit 2 Terminen oder 6 Monate mit 1 Termin pro Woche",
    levels: "A2 bis C1",
  },
];

export const included = [
  "Erste Probestunde (60 Minuten)",
  "Unterrichtsmaterialien für alle Kurse (digital)",
  "Persönliches Willkommensgeschenk",
  "Beratung zu Sprachprogrammen und Sprachschulen im Ausland",
  "Individuelle Literaturempfehlungen zum Englischlernen",
  "Englisch-Einstufungstest",
  "Teilnahme an Academy-Events und festlichen Apéros",
];

export const steps = [
  { title: "Entdecken", text: "Ermitteln Sie Ihr aktuelles Sprachniveau und Ihre persönlichen Lernziele." },
  { title: "Planen", text: "Wir entwickeln einen strukturierten Lernplan, der auf Ihre Ziele abgestimmt ist." },
  { title: "Anwenden", text: "Erweitern Sie Ihre Sprachkenntnisse durch praxisnahe Kommunikation und gezieltes Lernen." },
  { title: "Fortschritte erzielen", text: "Überprüfen Sie Ihre Entwicklung regelmässig und passen Sie Ihre Lernziele bei Bedarf an." },
];

export const discounts = [
  { title: "Familienrabatt", text: "Für alle Familienmitglieder." },
  { title: "Freunde- & Gruppenrabatt", text: "Für gemeinsam angemeldete Freunde sowie für Gruppen ab 3 Personen." },
  { title: "Seniorenrabatt", text: "Für Personen ab 60 Jahren." },
];
