# Website – Naherholungsverein Grauer Stein Radis e.V.

Seriöse, behördenkompatible, SEO- und barrierefreundliche Website. Reines HTML+CSS, ein Mini-JS nur für das Mobil-Menü. Läuft auf jedem einfachen Webhoster (z. B. All-Inkl, Hetzner, IONOS).

## Struktur
- `index.html` – Startseite
- `ueber-uns.html` – Über den Verein, Vorstand, Chronologie
- `naherholungsgebiet.html` – Das Gebiet, Natur, Wege, FAQ für Besucher
- `aktuelles.html` – Stellungnahmen, Termine, FAQ zur Bauordnungsthematik
- `mitglied-werden.html` – Mitgliedschaft + Aufnahmeformular
- `presse.html` – Pressebereich mit Kontakt, Factsheets, Zitaten
- `kontakt.html` – Kontaktwege + Impressum (Entwurf)
- `datenschutz.html` – Datenschutzerklärung (Entwurf)
- `styles.css` – gemeinsames Stylesheet
- `script.js` – Mini-Script (Mobilnavigation)
- `robots.txt` / `sitemap.xml` – SEO-Basics

## Vor dem Live-Gang zu tun
1. **Platzhalter [ ] ersetzen**: Vorstandsnamen, Anschrift, Registergericht, VR-Nummer, Beiträge, Telefonnummern.
2. **Domain**: z. B. `grauerstein.de` registrieren, TLS einrichten, Weiterleitung von `www.` bzw. auf `www.` konsistent einrichten (Canonical-URLs verweisen auf `www.`).
3. **Impressum & Datenschutz**: juristisch gegenlesen lassen, an tatsächlichen Hoster anpassen.
4. **E-Mail-Adressen**: `kontakt@` und `presse@` beim Hoster anlegen.
5. **Bilder**: eigenes Bildmaterial ergänzen – siehe Alt-Text-Konventionen im Stylepaket.
6. **Open-Graph-Bild** (`og-image.jpg`, ca. 1200×630 px) hinzufügen.
7. **Google Business Profile** als Organisation anlegen, Website verlinken.
8. Bei der Google Search Console und Bing Webmaster Tools die `sitemap.xml` einreichen.

## SEO-Besonderheiten
- Jede Seite hat eigenes `<title>`, `<meta description>`, `<link rel="canonical">`, Open-Graph- und Twitter-Cards.
- Strukturierte Daten (schema.org) auf Start-, Über- und Naherholungsseite.
- Semantisches HTML, eine H1 pro Seite, ordentliche Überschriftenhierarchie.
- Interne Verlinkung zwischen allen Kernseiten, Breadcrumbs, konsistente Footer-Navigation.
- Barrierefrei: Skip-Link, Farbkontraste WCAG AA, fokussierbare Navigation, tastaturbedienbare Menüs.

## Kontaktwege der Website
- `mailto:kontakt@grauerstein.de`
- `mailto:presse@grauerstein.de`

## Hosting-Empfehlung
Ein klassischer deutscher Webhoster mit Ein-Klick-TLS genügt. Alle Dateien einfach per SFTP in den Webroot laden – keine Datenbank, kein CMS nötig. Später lässt sich bei Bedarf ein leichtgewichtiges CMS (z. B. Kirby oder Grav) ergänzen, ohne das Stylesheet zu verändern.
