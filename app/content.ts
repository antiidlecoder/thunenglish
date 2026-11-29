// Alle Texte der Website an einem Ort – hier anpassen.

const wix = (id: string, w = 1400) =>
  `https://static.wixstatic.com/media/${id}/v1/fit/w_${w},h_${w},q_85,enc_auto/${id}`;

export const images = {
  // Rechter Bildteil (Thunersee) – links ist im Original Text eingebrannt
  hero: "https://static.wixstatic.com/media/0d96c9_d077b911f8a94706a18c968ba996046e~mv2.png/v1/crop/x_860,y_0,w_676,h_1024/fill/w_900,h_1200,al_c,q_85,enc_auto/hero.jpg",
  table: wix("0d96c9_908f7e8d8b9648068c6c11d2e716048f~mv2.jpg", 1200),
  portrait: wix("0d96c9_b7846993b0224a9bbbbb26509b8b86db~mv2.png", 1000),
  event: wix("0d96c9_abfd4f8f345d491b9ec39f01945a39b7~mv2.png", 1400),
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
    singleLabel: "Konversationstraining",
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
