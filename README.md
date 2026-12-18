# Artist Webdesign

Website von Artist Webdesign: Webdesign für Artists und kleine Unternehmen.
Live unter https://www.artist-webdesign.de.

## Entwickeln

```bash
npm install
npm run dev
```

Vor jedem Push:

```bash
npm run lint
npm run typecheck
npm run build
```

## Umgebungsvariablen

Das Kontaktformular und der Fragebogen schicken Mails über SMTP. Die Werte
liegen in Vercel, lokal in `.env.local` (nie einchecken).

| Variable | Zweck |
| --- | --- |
| `SMTP_HOST` | Mailserver |
| `SMTP_PORT` | Port, Standard 587. Bei 465 wird direkt verschlüsselt verbunden |
| `SMTP_USER` | Anmeldename |
| `SMTP_PASS` | Passwort bzw. App-Passwort |
| `SMTP_FROM` | Absenderadresse, sonst `SMTP_USER` |
| `NEXT_PUBLIC_SITE_URL` | Optional. Andere Domain für Canonical, Sitemap und robots.txt |

## Wo was steht

- `lib/site.ts`: Name, Anschrift, Kontakt, Domain. Eine Änderung hier reicht für Impressum, Datenschutz, Footer und Suchmaschinen.
- `lib/packages.ts`: Pakete und Preise.
- `lib/projects.ts`: Referenzprojekte.
- `lib/seo.ts`: Seitentitel, Beschreibungen und strukturierte Daten.
- `app/llms.txt/route.ts`: Kurzfassung der Seite für KI-Assistenten.
- `app/robots.txt/route.ts`: Regeln für Crawler, mit eigenen Gruppen für KI-Bots und `Content-Signal`.
- `lib/agents.ts`: Preise und Ablauf als Text für llms.txt, Agent Skill und WebMCP.
- `lib/agent-skill.ts`: der Agent Skill „website-anfragen“ und die Verzeichnisse unter `/.well-known/` (Skill-Index, `ai-catalog.json`, `ard.json`).
- `lib/page-markdown.ts` und `app/md/[[...path]]/route.ts`: Markdown-Fassung jeder Seite, erreichbar als `/services.md` (Startseite: `/index.md`) oder mit `Accept: text/markdown`. Die Umleitungen und Link-Header stehen in `next.config.js`. Kommt eine Seite dazu, muss sie dort in `pagePattern` und in `routes` in `lib/site.ts` stehen.
- `lib/attribution.ts`: Herkunft einer Anfrage (utm-Parameter, Anzeigenklick, verweisende Seite, Einstiegsseite). Wird einmal beim ersten Laden gelesen, nur im Arbeitsspeicher gehalten und mit Kontaktformular und Fragebogen geschickt. `app/api/contact/route.ts` schreibt sie als Block „Herkunft“ ans Ende der Mail. Kommt ein Feld dazu, muss es auch in die Datenschutzerklärung.
- `lib/public-api.ts` und `app/api/v1/`: öffentliche Lese-API (Pakete, Projekte, Kontakt, Status) mit OpenAPI-Beschreibung und Doku. Gefunden wird sie über `/.well-known/api-catalog` (RFC 9727). Ändert sich die Form einer Antwort, muss das Schema in `openApi()` mit.
- `lib/webmcp.ts` und `components/AgentTools.tsx`: WebMCP-Tools für KI-Agenten im Browser. Das Tool zum Ausfüllen des Kontaktformulars sitzt in `app/contact/page.tsx` und schickt nichts ab.
