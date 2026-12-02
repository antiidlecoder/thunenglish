/* eslint-disable @next/next/no-img-element */
import { Header } from "./components/Header";
import { Logo, Mountain } from "./components/Logo";
import { contact, courses, discounts, images, included, pillars, steps, type Course } from "./content";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] ${light ? "text-white/60" : "text-wine"}`}>
      <span className={`h-px w-8 ${light ? "bg-white/40" : "bg-wine/50"}`} />
      {children}
    </p>
  );
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-5 w-5 shrink-0 ${className}`} fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="9" stroke="currentColor" strokeOpacity=".3" />
      <path d="m6 10.3 2.6 2.5L14 7.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PriceCell({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl bg-cream px-4 py-3">
      <p className="text-[11px] uppercase tracking-wider text-stone">{label}</p>
      <p className="mt-1 font-serif text-2xl">
        <span className="text-sm text-stone">CHF </span>
        {value}
      </p>
    </div>
  );
}

function CourseCard({ c, i }: { c: Course; i: number }) {
  return (
    <article className="flex flex-col rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_-16px_rgba(38,55,42,0.18)] md:p-8">
      <p className="font-serif text-sm text-wine">0{i + 1}</p>
      <h3 className="mt-2 font-serif text-2xl leading-tight">{c.title}</h3>
      <p className="mt-4 text-[15px] leading-relaxed text-ink/70">{c.text}</p>

      <div className="mt-7">
        <div className="mb-2 flex items-baseline justify-between">
          <p className="text-sm font-medium">Gruppe <span className="font-normal text-stone">· pro Person</span></p>
          <p className="text-xs text-stone">{c.unit}</p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <PriceCell label="Online" value={c.prices.group.online} />
          <PriceCell label="Vor Ort" value={c.prices.group.onsite} />
        </div>
        <p className="mb-2 mt-5 text-sm font-medium">{c.singleLabel}</p>
        <div className="grid grid-cols-2 gap-2">
          <PriceCell label="Online" value={c.prices.single.online} />
          <PriceCell label="Vor Ort" value={c.prices.single.onsite} />
        </div>
      </div>

      <dl className="mt-7 space-y-3 border-t border-ink/10 pt-6 text-sm">
        <div className="flex gap-3">
          <dt className="w-20 shrink-0 text-stone">Dauer</dt>
          <dd>{c.duration}</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-20 shrink-0 text-stone">Niveau</dt>
          <dd>Gruppen für {c.levels}</dd>
        </div>
        <div className="flex gap-3">
          <dt className="w-20 shrink-0 text-stone">Material</dt>
          <dd>Kostenlos, digital</dd>
        </div>
      </dl>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <Header />

      <main id="top">
        {/* HERO */}
        <section className="relative overflow-hidden pt-28 md:pt-36">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-lake/10 blur-3xl" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28">
            <div className="reveal">
              <Eyebrow>Englischkurse in Thun & online</Eyebrow>
              <h1 className="font-serif text-[2.75rem] leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                Englisch lernen.
                <br />
                <em className="font-normal text-wine">Chancen eröffnen.</em>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/70">
                Ein individueller, durchdachter Ansatz mit einer zertifizierten Englischlehrkraft und über sieben Jahren
                Unterrichtserfahrung. Kommunizieren Sie sicherer und müheloser in einer internationalen Welt.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href="#kontakt" className="rounded-full bg-wine px-7 py-4 text-center font-medium text-white transition hover:bg-wine-dark">
                  Gratis Probestunde buchen
                </a>
                <a href="#kurse" className="rounded-full border border-ink/15 px-7 py-4 text-center font-medium transition hover:border-ink/40">
                  Kurse & Preise
                </a>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink/60">
                {["Einzel- & Gruppenunterricht", "Niveaus A1 bis C1", "Ab CHF 15 / Stunde"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="text-wine" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="reveal relative mx-auto w-full max-w-md [animation-delay:150ms] lg:max-w-none">
              <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-30px_rgba(38,55,42,0.45)]">
                <img src={images.hero} alt="Schloss Thun mit Altstadt, Aare und Alpenpanorama" width={1000} height={1250} fetchPriority="high" className="aspect-[4/5] max-h-[620px] w-full object-cover" />
              </div>
              <div className="absolute -bottom-6 left-6 rounded-2xl bg-forest px-6 py-4 text-white shadow-xl sm:left-auto sm:right-8">
                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Die erste Lektion</p>
                <p className="font-serif text-2xl">ist gratis</p>
              </div>
            </div>
          </div>
        </section>

        {/* ANSATZ */}
        <section id="ansatz" className="border-y border-ink/5 bg-white py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              <div>
                <Eyebrow>Unser Ansatz</Eyebrow>
                <h2 className="font-serif text-4xl leading-tight md:text-5xl">Mehr als nur eine Sprache</h2>
              </div>
              <p className="text-lg leading-relaxed text-ink/70 lg:pt-10">
                Englischlernen bedeutet mehr als Wortschatz und Grammatik. Es geht darum, Gedanken klar auszudrücken, neue
                Perspektiven zu verstehen und sich in jeder Gesprächssituation sicher zu fühlen. Unser Ansatz verbindet
                strukturiertes Lernen mit praxisnaher Kommunikation und individueller Betreuung.
              </p>
            </div>

            <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/10 md:grid-cols-3">
              {pillars.map((p, i) => (
                <div key={p.title} className="bg-white p-8 md:p-10">
                  <p className="font-serif text-5xl text-wine/25">0{i + 1}</p>
                  <h3 className="mt-6 font-serif text-2xl">{p.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KURSE */}
        <section id="kurse" className="bg-sand/60 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>Kurse & Preise</Eyebrow>
                <h2 className="font-serif text-4xl leading-tight md:text-5xl">Drei Wege zu Ihrem Englisch</h2>
              </div>
              <p className="max-w-sm text-ink/70">Online, im Einzelunterricht oder in kleinen Gruppen in Thun – ganz nach Ihren Zielen.</p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {courses.map((c, i) => (
                <CourseCard key={c.title} c={c} i={i} />
              ))}
            </div>

            <div className="mt-6 grid items-center gap-10 rounded-3xl bg-forest p-8 text-white md:p-12 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <Eyebrow light>Kostenlos inklusive</Eyebrow>
                <h3 className="font-serif text-3xl leading-tight md:text-4xl">Bei jedem Kurs dabei – ohne Aufpreis</h3>
                <a href="#kontakt" className="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-medium text-forest transition hover:bg-cream">
                  Anfrage senden
                </a>
              </div>
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {included.map((t) => (
                  <li key={t} className="flex gap-3 text-white/85">
                    <Check className="mt-0.5 text-white" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* WEG / STEPS */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
            <div className="overflow-hidden rounded-[2rem]">
              <img src={images.table} alt="Aufgeschlagenes Buch auf einem Holztisch" className="aspect-[4/5] w-full object-cover" loading="lazy" />
            </div>
            <div>
              <Eyebrow>So lernen Sie bei uns</Eyebrow>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">Ein durchdachter Weg zum Englischlernen</h2>
              <p className="mt-6 leading-relaxed text-ink/70">
                Die Academy basiert auf der Überzeugung, dass Sprachenlernen intellektuell anregend, klar strukturiert und
                lebensnah sein sollte – eine Lernumgebung, in der Neugier, Selbstvertrauen und kontinuierliche Fortschritte
                Hand in Hand gehen.
              </p>
              <ol className="mt-10 space-y-6">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-wine/30 font-serif text-wine">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl">{s.title}</h3>
                      <p className="mt-1 text-ink/70">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* RABATTE */}
        <section id="rabatte" className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-wine">Spezialangebote</p>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">Gemeinsam lernen lohnt sich</h2>
              <p className="mt-5 text-ink/70">Kontaktieren Sie uns für aktuelle Konditionen und Details zu den Angeboten.</p>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {discounts.map((d, i) => (
                <div key={d.title} className={`rounded-3xl p-8 ${i === 1 ? "bg-wine text-white" : "bg-sand/70"}`}>
                  <p className="font-serif text-6xl leading-none">
                    10<span className="text-3xl">%</span>
                  </p>
                  <h3 className="mt-6 font-serif text-2xl">{d.title}</h3>
                  <p className={`mt-2 ${i === 1 ? "text-white/80" : "text-ink/70"}`}>{d.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <a href="#kontakt" className="inline-block rounded-full border border-ink/15 px-7 py-3.5 font-medium transition hover:border-ink/40">
                Angebot anfragen
              </a>
            </div>
          </div>
        </section>

        {/* ÜBER */}
        <section id="ueber" className="py-20 md:py-28">
          <div className="mx-auto grid max-w-5xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[auto_1fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-[200px] sm:max-w-[230px]">
              <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2rem] bg-sand" />
              <img src={images.portrait} alt="Dr. K. Berger, Gründerin der Academy" className="h-auto w-full rounded-[1.75rem]" loading="lazy" />
            </div>
            <div>
              <Eyebrow>Über die Academy</Eyebrow>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">
                Englischkurse in Thun mit Dr. Berger, PhD
              </h2>
              <p className="mt-2 font-serif text-xl italic text-wine">Gründerin der Academy</p>
              <p className="mt-6 leading-relaxed text-ink/70">
                Entdecken Sie gemeinsam mit einer zertifizierten Englischlehrkraft mit über sieben Jahren
                Unterrichtserfahrung einen individuellen und durchdachten Ansatz zum Englischlernen. Verbessern Sie Ihre
                Englischkenntnisse und stärken Sie Ihr Selbstvertrauen.
              </p>
              <p className="mt-4 leading-relaxed text-ink/70">
                Wir bieten Englischunterricht in Thun sowie flexible Online-Kurse an. Unser Ansatz verbindet fundierte
                Sprachvermittlung mit praxisnaher Kommunikation – in Ihrem eigenen Lerntempo.
              </p>
            </div>
          </div>
        </section>

        {/* EVENT */}
        <section className="px-5 md:px-8">
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-forest text-white lg:grid-cols-2">
            <img src={images.event} alt="Apéro zur feierlichen Eröffnung" className="h-full min-h-64 w-full object-cover" loading="lazy" />
            <div className="p-8 md:p-12 lg:p-14">
              <Eyebrow light>Bevorstehende Veranstaltung</Eyebrow>
              <h2 className="font-serif text-3xl leading-tight md:text-4xl">Eröffnung der English Language Academy</h2>
              <p className="mt-5 leading-relaxed text-white/80">
                Ein herzliches Willkommens-Apéro zur Feier der Eröffnung unserer Academy. Kostenlos für Academy-Teilnehmende.
              </p>
              <p className="mt-6 border-t border-white/15 pt-6 text-sm text-white/60">
                Datum und Uhrzeit werden den Academy-Teilnehmenden persönlich mitgeteilt.
              </p>
            </div>
          </div>
        </section>

        {/* KONTAKT */}
        <section id="kontakt" className="py-20 md:py-32">
          <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-wine">Kontakt</p>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">Beginnen Sie Ihre Reise</h2>
            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-ink/70">
              Schreiben Sie uns eine unverbindliche E-Mail – wir melden uns persönlich und vereinbaren Ihre kostenlose
              Probestunde.
            </p>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Anfrage Englischkurs")}`}
              className="group mt-12 inline-flex flex-col items-center gap-5 w-full max-w-full rounded-3xl bg-white px-5 py-10 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_20px_60px_-24px_rgba(38,55,42,0.3)] transition hover:-translate-y-0.5 sm:w-auto sm:px-14"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-wine/10 text-wine">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 6.5 8.5 6.5 8.5-6.5" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="[overflow-wrap:anywhere] font-serif text-xl text-ink underline decoration-wine/30 decoration-2 underline-offset-8 transition group-hover:text-wine group-hover:decoration-wine sm:text-4xl">
                {contact.email}
              </span>
              <span className="rounded-full bg-wine px-7 py-3.5 font-medium text-white transition group-hover:bg-wine-dark">
                E-Mail schreiben
              </span>
            </a>
            <p className="mt-10 text-ink/70">
              {contact.street}, {contact.city}
              <span className="mx-2 text-ink/30">·</span>
              Online-Unterricht verfügbar
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-forest py-14 text-white/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <Logo light />
            <p className="mt-6 font-serif text-2xl italic text-white">Englisch lernen. Chancen eröffnen.</p>
          </div>
          <div className="text-sm leading-relaxed md:text-right">
            <p>
              {contact.street}, {contact.city}
            </p>
            <a href={`mailto:${contact.email}`} className="hover:text-white">
              {contact.email}
            </a>
            <p className="mt-4 flex items-center gap-2 text-white/40 md:justify-end">
              <Mountain className="h-3 w-6" />© {new Date().getFullYear()} English Language Academy by Dr. Berger, PhD
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
