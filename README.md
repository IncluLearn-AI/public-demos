# IncluLearn.AI – Public Demos

Öffentliches statisches Demonstrations- und Evaluationsportal. Kein Experimentierlabor, keine Produktionsplattform. [Epic #1](https://github.com/IncluLearn-AI/public-demos/issues/1).

**Portaladresse:** https://inclulearn-ai.github.io/public-demos/ (Pages aktiviert; [erstes Deployment erfolgreich](https://github.com/IncluLearn-AI/public-demos/actions/runs/49543426929); unangemeldeter Live-Test offen).

## Einmaliges Setup

Eingerichtet durch den Human Maintainer: [Settings → Pages](https://github.com/IncluLearn-AI/public-demos/settings/pages), Source **Deploy from a branch**, Branch **main**, Ordner **/docs**, Enforce HTTPS. Keine eigene Domain, keine Secrets, kein eigener Deployment-Workflow. `docs/.nojekyll` deaktiviert Jekyll. Nach Deployment Startseite, Demo-URLs und 404 ohne Login testen, auch mit Tastatur/Screenreader. Erst dann Links in Discussions teilen.

## Veröffentlichung

- In Experimentier-Repos entwickeln und evaluieren, nur geeignete öffentlich teilbare Artefakte hier per PR übernehmen. Ein öffentlicher PR ist bereits öffentlich; keine privaten oder nicht zur Weitergabe geeigneten Inhalte hineinkopieren.
- Versionen unter `docs/demos/<bereich>/<demo>/v1/index.html`, dann v2 usw.; veröffentlichte Fassungen nicht überschreiben. Demo-Übersicht und Portal-Index ergänzen. Relative URLs für normale Seiten; 404 nutzt den festen Pages-Projektpfad.
- Experimentelle Artefakte möglichst bytegleich übernehmen. Kein Portal-Wrapper, keine nachträgliche stille Korrektur. Quellen-/Versionsnachweis in [publication-record.md](publication-record.md). Keine Behauptung von WCAG-Konformität oder Lehrfreigabe.
- Feedback über bestehende [Projekt-Discussions](https://github.com/orgs/IncluLearn-AI/discussions), alternativ bekannte Projektkontaktperson. Vorlage: [evaluation-template.md](evaluation-template.md). Direkte versionierte URLs statt main- oder Latest-Links teilen.

## Prüfung

Node 22+, `npm ci`, `npx playwright install chromium` (Linux ggf. `--with-deps`).
Lokal in einem Terminal `mkdir -p /tmp/inclulearn-pages && ln -s "$PWD/docs" /tmp/inclulearn-pages/public-demos && python3 -m http.server 4173 --bind 127.0.0.1 --directory /tmp/inclulearn-pages` (einmalig in frischem Ordner). In einem zweiten Terminal `npm run check`. Alternativ anderer HTTP-Server, BASE_URL muss auf dessen Projekt-Unterpfad zeigen. CI nutzt einen frischen temporären Server mit dem tatsächlichen Unterpfad.

CI prüft alle HTML-Dateien bei 320/1280 CSS px, interne Links/Fragmente und Ressourcen, Portal-Skip-Link, einen Mindestcheck des Hauptinhalts (Layoutgröße, CSS visibility/opacity; keine vollständige visuelle Prüfung), Portal-Reflow und axe (WCAG-2.0–2.2 A/AA-Tags). Technische Abruf-/Scanfehler, kaputte Portal-/Demo-Links sowie Portal-Befunde führen zum Fehler; rein semantische Befunde (Titel/lang/main, doppelte IDs), Überlauf und axe-Findings in experimentellen Demos nur informativ. Sichtbarkeits-Regressionscheck für display:none, visibility:hidden und opacity:0 einschließlich eines transparenten Vorfahren. Kaputte Fragmentziele bleiben technische Fehler. Externe Links, tatsächliche Pages-404-Auslieferung, Fachsemantik, vollständige Tastaturbedienung und reale AT-Tests werden nicht automatisch nachgewiesen. Keine vollständige WCAG-/BITV-Prüfung. Keine Branch-Protection eingerichtet.

## Status

KI-assistierter Aufbau; [Independent Review des initialen Portals](https://github.com/IncluLearn-AI/public-demos/pull/6#issuecomment-7731781325) APPROVE WITH FOLLOW-UPS, PR #6 gemergt. CI-Follow-up #7; Pages aktiviert, erstes Deployment erfolgreich, öffentlicher Live-Test und menschliche Abnahme offen. Baum-Demo v1 auf main. SQL-Fassungen v1/v2 zur öffentlichen Weitergabe freigegeben (Issue #3) und zur Veröffentlichung vorbereitet; siehe [Publikationsnachweis](publication-record.md).
