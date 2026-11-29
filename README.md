# English Language Academy by Dr. Berger – Website

Next.js-Website (statischer Export) für die English Language Academy in Thun.

- **Live:** https://antiidlecoder.github.io/thunenglish/
- **Texte & Preise ändern:** `app/content.ts`
- **Seitenaufbau:** `app/page.tsx`
- **Kontaktformular:** `app/components/ContactForm.tsx` (öffnet eine vorausgefüllte E-Mail an info.thunenglish@gmail.com)

Jeder Push auf `main` baut die Seite und veröffentlicht sie über GitHub Actions auf dem Branch `gh-pages`.

Für eine eigene Domain: in GitHub Pages die Domain eintragen und im Workflow `BASE_PATH=""` für den Build setzen.

## Lokal

```bash
npm install
npm run dev
```
