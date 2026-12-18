# Regeln für dieses Repo

- **Sprache:** Doku und Code-Kommentare auf Deutsch, Schweizer Rechtschreibung (ss statt ß). Die Oberfläche gibt es in Deutsch, Englisch, Französisch und Italienisch: neue Texte immer in `src/webparts/gespraechsaufzeichnungen/i18n.ts` in allen vier Sprachen (der Build schlägt fehl, wenn eine fehlt), Teams-Manifest in `teams/en.json`, `fr.json`, `it.json`.
- **Keine Firmen- oder Providernamen** in Code, Konfiguration und Doku.
- **Changelog-Pflicht:** Jede Änderung, die Nutzer betrifft, kommt im selben Commit in `CHANGELOG.md` (Keep a Changelog, Abschnitte Neu / Geändert / Behoben / Sicherheit, Kopf `## [x.y.z] – JJJJ-MM-TT`).
- **Version:** oberste Version im Changelog = `package.json` = `config/package-solution.json` (vierstellig, z. B. 0.1.0.0). SemVer: neue Funktion → Minor, Fehlerbehebung → Patch.
- **Checks vor jedem Commit:** `npm run build` (Heft: TypeScript, ESLint, Paket) ohne Fehler.
- **Commits:** direkt auf `main`. Commit-Titel und -Beschreibung im Antworttext nennen, keine separate Commit-Datei.
- **Sicherheit:** Daten nur über `SPHttpClient` im Namen des angemeldeten Benutzers; keine Geheimnisse im Client, keine externen Quellen.
