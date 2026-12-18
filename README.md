# Gesprächsaufzeichnungen (SPFx-Web-Part und Teams-App)

**Deutsch** · [English](README.en.md)

Zeigt die Gesprächsaufzeichnungen des [Teams-SBC](https://github.com/mozilla0/freeswitch-teams) aus einer SharePoint-Bibliothek an.

- **Meine Aufzeichnungen:** Jeder Teams-Benutzer sieht nur seine eigenen Aufnahmen. Der SBC gibt dem beteiligten Benutzer beim Hochladen Leserecht auf die Datei; die App selbst braucht keine zusätzlichen Berechtigungen.
- **Alle Aufzeichnungen:** Besitzer der Site sehen alle Aufnahmen inklusive Spalte «Teams-Benutzer».
- Anhören direkt in der Liste, Herunterladen, Filter nach Zeitraum und Richtung, Suche nach Nummer oder Name, Symbol für Inland (Schweizerkreuz) und Ausland (Globus).
- Läuft als persönliche App und als Tab in Teams sowie als Web Part auf SharePoint-Seiten.
- Oberfläche in Deutsch, Englisch, Französisch und Italienisch (Sprache aus Teams bzw. SharePoint).

![Mockup](docs/mockup.png)

## Voraussetzungen

- SharePoint-Site mit der Bibliothek «Aufzeichnungen» und den Spalten des SBC. Einrichtung mit `scripts/sharepoint-setup.ps1` aus dem SBC-Repo (Standard-Site `/sites/app-callrecording`).
- SharePoint Framework 1.24, Node.js 22 (LTS).

## Bauen

```bash
npm ci
npm run build
```

Das Paket liegt danach unter `sharepoint/solution/spfx-callrecording.sppkg`. Jeder Push auf `main` baut es auch per GitHub Action (Artefakt «sppkg»).

## Bereitstellen

```powershell
Connect-PnPOnline -Url https://firma-admin.sharepoint.com -Interactive -ClientId <PnP-App>
Add-PnPApp -Path ./spfx-callrecording.sppkg -Scope Tenant -Publish -Overwrite
```

Danach im App-Katalog die App «Gespraechsaufzeichnungen» auswählen und **«Zu Teams hinzufügen»** bzw. **«Mit Teams synchronisieren»** wählen. Das Paket bringt ein eigenes Teams-Manifest mit (`teams/manifest.json`, gepackt in `teams/TeamsSPFxApp.zip`): In Teams heisst die App «Gesprächsaufzeichnungen» und lässt sich als persönliche App an die Seitenleiste anheften. Im Teams Admin Center muss das Zulassen benutzerdefinierter Apps eingeschaltet sein.

Nach einer Änderung an `teams/manifest.json` oder den Symbolen das ZIP neu erstellen: `cd teams && zip -j TeamsSPFxApp.zip manifest.json en.json fr.json it.json *_color.png *_outline.png`.

Andere Site oder Bibliothek: in den Eigenschaften des Web Parts «Site (serverrelativer Pfad)» und «Bibliothek» anpassen.

## Datenschutz

Die App liest nur, was der angemeldete Benutzer in SharePoint sehen darf. Aufbewahrung und Löschung steuert eine Aufbewahrungsrichtlinie auf der Site. Beim Aufnehmen gelten Art. 179ter StGB und das DSG; siehe die Hinweise im SBC-Repo.

## Lizenz

[GNU AGPLv3](LICENSE)
