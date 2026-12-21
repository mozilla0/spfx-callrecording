# Changelog

Alle nennenswerten Änderungen an diesem Projekt. Format nach [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), Versionierung nach [SemVer](https://semver.org/lang/de/).

## [0.3.1] – 2026-12-21

### Neu

- Eigenes Symbol im SharePoint-App-Katalog (bisher Standardsymbol).

## [0.3.0] – 2026-12-18

### Neu

- Oberfläche in Deutsch, Englisch, Französisch und Italienisch; die Sprache kommt aus Teams bzw. SharePoint. Teams-App und Web Part tragen Name und Beschreibung in allen vier Sprachen.

## [0.2.2] – 2026-12-18

### Behoben

- Teams-Manifest auf Version 1.25: unterstützt alle Kanaltypen (supportsChannelFeatures), keine Platzhalter-Domains mehr in validDomains – beides verlangt das Teams Admin Center beim Hochladen

## [0.2.1] – 2026-12-18

### Behoben

- Teams-Manifest: Eigenschaft «packageName» entfernt, die das Schema 1.17 nicht erlaubt (Hochladen im Teams Admin Center schlug fehl). Das Manifest wird jetzt gegen das offizielle Schema geprüft

## [0.2.0] – 2026-12-18

### Neu

- Eigenes Teams-Manifest: In Teams heisst die App «Gesprächsaufzeichnungen» mit Beschreibung und Mikrofon-Symbol (persönliche App «Aufzeichnungen» und Tab für Teams)

### Behoben

- «Zu Teams hinzufügen» schlug fehl, weil der automatisch erzeugte Name länger als die in Teams erlaubten 30 Zeichen war. Der Paketname heisst jetzt «Gespraechsaufzeichnungen»

## [0.1.1] – 2026-12-18

### Behoben

- App-Katalog lehnte das Paket ab («The 'Name' attribute is invalid»): der interne Paketname enthält keine Umlaute und Leerzeichen mehr; angezeigt wird weiterhin «Gesprächsaufzeichnungen»

## [0.1.0] – 2026-12-18

### Neu

- Web Part und Teams-App «Gesprächsaufzeichnungen»: Liste der eigenen Aufnahmen (Besitzer der Site: alle), Anhören, Herunterladen, Filter nach Zeitraum und Richtung, Suche, Inland/Ausland-Symbol
- Dunkles Farbschema passend zur Weboberfläche des SBC
- Site und Bibliothek in den Eigenschaften des Web Parts einstellbar (Standard `/sites/app-callrecording`, «Aufzeichnungen»)
