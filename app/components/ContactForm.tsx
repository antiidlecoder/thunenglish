"use client";

import { useState } from "react";
import { contact, courses } from "../content";

const formats = ["Gruppenunterricht", "Einzelunterricht", "Online"];
const durations = ["3 Monate, 2 Termine pro Woche", "6 Monate, 1 Termin pro Woche", "Einzellektionen nach Absprache"];
const levels = ["A1–A2", "B1", "B2", "C1", "Bin mir nicht sicher"];

function Chips({ name, options, required }: { name: string; options: string[]; required?: boolean }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <label key={o} className="cursor-pointer">
          <input type="radio" name={name} value={o} required={required && i === 0} className="peer sr-only" />
          <span className="block rounded-full border border-ink/15 px-4 py-2 text-sm text-ink/80 transition peer-checked:border-wine peer-checked:bg-wine peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-wine/40 hover:border-ink/40">
            {o}
          </span>
        </label>
      ))}
    </div>
  );
}

const input =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/35 outline-none transition focus:border-wine focus:ring-2 focus:ring-wine/15";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const v = (k: string) => (d.get(k) as string) || "–";
    const body = [
      `Vorname: ${v("vorname")}`,
      `Nachname: ${v("nachname")}`,
      `E-Mail: ${v("email")}`,
      `Telefon: ${v("telefon")}`,
      `Lernformat: ${v("format")}`,
      `Programm: ${v("programm")}`,
      `Kursdauer: ${v("dauer")}`,
      `Englischniveau: ${v("niveau")}`,
      "",
      `Nachricht:`,
      v("nachricht"),
    ].join("\n");
    const subject = `Anfrage Englischkurs – ${v("vorname")} ${v("nachname")}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="vorname" required placeholder="Vorname*" className={input} />
        <input name="nachname" required placeholder="Nachname*" className={input} />
        <input name="email" type="email" required placeholder="E-Mail-Adresse*" className={input} />
        <input name="telefon" type="tel" placeholder="Telefonnummer" className={input} />
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Bevorzugtes Lernformat*</legend>
        <Chips name="format" options={formats} required />
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Programm von Interesse*</legend>
        <Chips name="programm" options={courses.map((c) => c.title)} required />
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Kursdauer</legend>
        <Chips name="dauer" options={durations} />
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">Aktuelles Englischniveau*</legend>
        <Chips name="niveau" options={levels} required />
      </fieldset>

      <textarea name="nachricht" rows={4} placeholder="Ihre Nachricht (optional)" className={input} />

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="shrink-0 whitespace-nowrap rounded-full bg-wine px-8 py-4 font-medium text-white transition hover:bg-wine-dark"
        >
          Anfrage senden
        </button>
        <p className="text-sm text-stone">
          {sent
            ? "Ihr E-Mail-Programm wurde geöffnet – bitte die Nachricht noch absenden."
            : "Die Anfrage öffnet sich in Ihrem E-Mail-Programm."}
        </p>
      </div>
    </form>
  );
}
