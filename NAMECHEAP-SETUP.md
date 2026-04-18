# Domain-Setup: grauerstein.de (Namecheap)

Praktischer Ablauf für Dominik. Schritt für Schritt, in der empfohlenen Reihenfolge.

---

## Schritt 1: Hosting wählen

Namecheap selbst bietet Hosting an (Stellar / EasyWP). Für unsere Zwecke –
DSGVO, deutsche Nutzer, statische Website – empfehle ich einen **deutschen
Hoster**. Die Domain bleibt bei Namecheap, nur der Webspace liegt in
Deutschland.

**Empfehlung (in dieser Reihenfolge):**

| Hoster | Paket | Kosten/Monat | Warum |
|---|---|---|---|
| **All-Inkl** | Privat | ca. 3,50 € | Klassiker, sehr stabil, Server in DE, Let's Encrypt 1-Klick, unkomplizierter Support |
| **Hetzner** | Web Basic | ca. 2,30 € | Größter deutscher Hoster, sehr schnell, Hetzner Console |
| **IONOS** | Basic | ca. 1–3 € | Marktführer, viel Marketing, Interface mag manche stören |
| **Uberspace** | Pay what you want | ab 5 € | Für Tekkie-Freunde, viel Freiheit, flache SSH-Shell |

Für eine rein statische Website wie diese ist das kleinste Paket ausreichend.
Kein PHP, keine Datenbank, kein WordPress nötig.

---

## Schritt 2: Nameserver bei Namecheap setzen

Sobald Du weißt, welchen Hoster Du nimmst, hast Du zwei Wege:

### Weg A (empfohlen): Nameserver komplett auf den Hoster zeigen lassen

Der Hoster teilt Dir nach Bestellung zwei Nameserver mit, z. B.:

```
ns1.kasserver.com          (All-Inkl)
ns2.kasserver.com
```

oder

```
ns1.first-ns.de            (Hetzner)
robotns2.second-ns.de
robotns3.second-ns.com
```

In Namecheap dann:

1. Einloggen bei namecheap.com
2. **Domain List → grauerstein.de → Manage**
3. Im Feld **Nameservers** von „Namecheap BasicDNS" auf **Custom DNS** umstellen
4. Die Nameserver Deines Hosters eintragen, speichern
5. Propagation abwarten (zwischen 1 und 24 Stunden, meist deutlich schneller)

Ab dann verwaltest Du alle DNS-Einstellungen bequem im Hoster-Panel.

### Weg B: Namecheap DNS behalten, nur A-Records setzen

Wenn Du die Nameserver nicht umstellen willst, trägst Du im Reiter
**Advanced DNS** folgende Records ein. Die **Server-IP** steht im Bestätigungs-
Mail des Hosters oder im Hoster-Panel.

| Type | Host | Value | TTL |
|---|---|---|---|
| A Record | @ | [IP-Adresse Deines Hosters] | Automatic |
| A Record | www | [IP-Adresse Deines Hosters] | Automatic |

Weg A ist etwas einfacher zu warten, Weg B ist flexibler. Für den ersten
Start empfehle ich Weg A.

---

## Schritt 3: Domain im Hoster-Panel aufschalten

Nach der Nameserver-Umstellung:

1. Im Hoster-Panel die Domain **grauerstein.de** verknüpfen
2. Als **Hauptdomain** einrichten
3. Webroot-Verzeichnis anlegen (meist automatisch, z. B. `/www/`)
4. **HTTPS / Let's Encrypt aktivieren** – bei allen genannten Hostern ein Klick
5. **Weiterleitung einrichten**:
   - `grauerstein.de` → `www.grauerstein.de` (oder umgekehrt, je nach Deiner Wahl)
   - `http://` → `https://` (erzwingen)

Die Canonical-URLs der Website verweisen aktuell auf **www.grauerstein.de**.
Behalte diese Wahl bei, dann musst Du nichts an den HTML-Dateien ändern.

---

## Schritt 4: Website-Dateien hochladen

Die HTML-Dateien in diesem Ordner per **SFTP** in den Webroot kopieren:

```
index.html
ueber-uns.html
naherholungsgebiet.html
aktuelles.html
mitglied-werden.html
presse.html
kontakt.html
datenschutz.html
styles.css
script.js
robots.txt
sitemap.xml
```

FTP-Programme, die ich empfehle:

- **FileZilla** (Windows/Mac/Linux, kostenlos)
- **Cyberduck** (Mac, schöne Oberfläche)
- **Transmit** (Mac, kostenpflichtig, aber exzellent)

Die Zugangsdaten bekommst Du vom Hoster. Achtung: SFTP (Port 22), nicht
unverschlüsseltes FTP.

---

## Schritt 5: E-Mail-Adressen einrichten

Du brauchst mindestens zwei Postfächer:

- **kontakt@grauerstein.de** – für alle allgemeinen Anfragen
- **presse@grauerstein.de** – für Medienanfragen

Zwei Optionen:

### Option A: E-Mail beim Webhoster (empfohlen)

Alle genannten Hoster bringen E-Mail-Funktion mit. Im Hoster-Panel unter
„E-Mail" / „Postfächer" zwei Postfächer anlegen. Kosten: in der Regel
inklusive oder sehr günstig.

### Option B: Namecheap Private Email

Namecheap bietet eigenes E-Mail-Hosting an (ca. 10 USD/Jahr für ein
Postfach, Weiterleitungen kostenlos). Dafür musst Du die **MX-Records**
auf Namecheap zeigen lassen. Anleitung gibt Namecheap beim Buchen direkt.

### Option C: Einfache Weiterleitung (kein eigener Posteingang)

Wenn Du keine echten Postfächer willst, kannst Du kostenlose
**E-Mail-Weiterleitungen** einrichten (sowohl bei Namecheap wie bei den
Hostern). `kontakt@grauerstein.de` wird dann einfach an Deine private
Adresse weitergeleitet. Nachteil: Antworten gehen von Deiner privaten
Adresse raus – nicht ideal für einen Verein.

Ich empfehle **Option A**.

---

## Schritt 6: Kleine aber wichtige Detail-Records

Sobald DNS und Hosting stehen, diese zusätzlichen DNS-Einträge setzen
(im Hoster-Panel oder bei Namecheap Advanced DNS):

| Type | Host | Value | Zweck |
|---|---|---|---|
| CAA | @ | `0 issue "letsencrypt.org"` | Nur Let's Encrypt darf TLS-Zertifikate ausstellen |
| TXT | @ | `v=spf1 include:[hoster-spf] -all` | SPF gegen E-Mail-Spoofing |
| TXT | _dmarc | `v=DMARC1; p=quarantine; rua=mailto:kontakt@grauerstein.de` | DMARC-Policy |

Der genaue SPF-Wert richtet sich nach Deinem E-Mail-Hoster (All-Inkl,
Hetzner, Namecheap). Die Hoster geben das im Panel an.

---

## Schritt 7: Nach dem Go-Live

Sobald die Seite unter `https://www.grauerstein.de/` erreichbar ist:

1. **Google Search Console** (search.google.com/search-console) – Property anlegen, per DNS-TXT verifizieren, `sitemap.xml` einreichen
2. **Bing Webmaster Tools** – dito
3. **Google Business Profile** (business.google.com) – als Organisation eintragen, Adresse, Foto, Website-Link
4. **Backlinks anfragen**:
   - Stadt Kemberg
   - Naturpark Dübener Heide
   - Tourismusverband Wittenberg
   - Landkreis Wittenberg
5. **Website-Check**:
   - Lighthouse laufen lassen (im Chrome DevTools): Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 90
   - Mobile-friendly-Test: search.google.com/test/mobile-friendly
   - Rich-Results-Test: search.google.com/test/rich-results

---

## Häufige Stolperfallen

- **„Die Seite lädt nicht"** nach Nameserver-Umstellung: oft einfach DNS-Cache. 2–12 Stunden abwarten oder `ipconfig /flushdns` (Windows) / `sudo killall -HUP mDNSResponder` (Mac).
- **„Das Zertifikat ist nicht gültig"**: Let's Encrypt braucht manchmal 5–15 Minuten nach der Aktivierung. Einmal im Hoster-Panel „SSL erneuern" klicken.
- **„`grauerstein.de` zeigt eine leere Seite, `www.grauerstein.de` funktioniert"**: Weiterleitung ohne-www → mit-www im Hoster-Panel nicht gesetzt. Muss aktiviert werden.
- **Namecheap Domain-Privacy**: lassen. Das ist WHOIS-Anonymisierung und kostenfrei bei Namecheap enthalten. Stört die Website nicht.

---

## Geschätzte Zeit insgesamt

- Hoster bestellen & Zugangsdaten erhalten: 10–30 Minuten
- Nameserver umstellen: 5 Minuten + DNS-Propagation
- Dateien hochladen: 10 Minuten
- HTTPS, E-Mail, Weiterleitungen: 30 Minuten
- Search Console, Business Profile: 30 Minuten

**Gesamt: ein halber Abend.** Danach läuft die Seite stabil ohne weitere Eingriffe.
