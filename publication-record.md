# Publikationsnachweis

Status: KI-assistiert, [Independent Review](https://github.com/IncluLearn-AI/public-demos/pull/6#issuecomment-7731781325) abgeschlossen (APPROVE WITH FOLLOW-UPS), PR #6 gemergt; Baum und SQL v1/v2 erfolgreich bereitgestellt ([Deployment 49550196556](https://github.com/IncluLearn-AI/public-demos/actions/runs/49550196556)). Human Maintainer meldet bisherige Websites grundsätzlich korrekt angezeigt; expliziter unangemeldeter Test, 404-/AT-Test und menschliche fachliche Abnahme nicht belegt. Weitere Beispiele nach Merge und Deployment dieses PRs.

| Demo | Quelle (Learning Media Lab) | Git-Blob | Öffentliche Zieladresse |
| --- | --- | --- | --- |
| Synthetischer Baum v1 | examples/synthetic-tree/index.html, synthetic-bst-001, Quellentwurf 0.2 | f91f51bea04cd08a440be1e00bad13423d374d04 | https://inclulearn-ai.github.io/public-demos/demos/learning-media/synthetic-tree/v1/ |
| SQL v1 (EXP-001 Rohoutput) | test-data/outputs/EXP-001-A-sql-run01.html | 425546db93983ffde9d00eb49aa0e8b5e4945d53 | https://inclulearn-ai.github.io/public-demos/demos/learning-media/exp-001-sql/v1/ |
| SQL v2 (EXP-001 Korrekturfassung) | test-data/outputs/EXP-001-A-sql-run01-revised.html | af52078b32f4202dc11d0a18caa68642ccab985c | https://inclulearn-ai.github.io/public-demos/demos/learning-media/exp-001-sql/v2/ |
| Mathematik v1 (EXP-002 Rohoutput) | test-data/outputs/EXP-002-A-math-run01.html | 483b7dea4e4970cb38a70e2a4f38f68b604f52cb | https://inclulearn-ai.github.io/public-demos/demos/learning-media/exp-002-mathematics/v1/ |
| Mathematik v2 (EXP-002 Korrekturfassung) | test-data/outputs/EXP-002-A-math-run01-revised.html | e863213233e51498f764b9fc4c1511e97008477c | https://inclulearn-ai.github.io/public-demos/demos/learning-media/exp-002-mathematics/v2/ |
| Zustandsautomaten v1 (EXP-003 Rohoutput) | test-data/outputs/EXP-003-A-automata-run01.html | 2c54d40122895c18069e7455ddaf6c11b838332b | https://inclulearn-ai.github.io/public-demos/demos/learning-media/exp-003-automata/v1/ |

Synthetisches projektinternes Beispiel, unveränderte HTML-Übernahme; keine externen Assets. Kein Nachweis fachlicher Freigabe oder bestätigter Barrierefreiheit. Git-Blob auf main mit Quelle identisch; unabhängiger Base64-Vergleich im Review bestätigt. Wissenschaftliche Messungen verbleiben im Lab.

## SQL-Demonstratoren (EXP-001)

Öffentliche Weitergabe der beiden SQL-Beispiele durch den Human Maintainer am 15.12.2026 ausdrücklich bestätigt (Issue #3). Quelle: 13-SQL.pdf, INF1006 Praktische Informatik 2, Prof. Dr. Weigel, THM. Quell-Commit im Learning Media Lab: `bfccbd92df21fdaeeaf2af32d3176caa73ef1f4a`. Nur die zwei freigegebenen HTML-Fassungen übernommen, nicht das Original-PDF oder weitere Lab-Daten.

Version 1 ist der explorative A-nahe Rohoutput; Version 2 ist die gezielte Korrekturfassung nach KI-Review (kein zweiter Modelllauf). Beide Fassungen bleiben unverändert, auch bei experimentellen Mängeln. Keine fachliche Freigabe oder bestätigte Barrierefreiheit. Wissenschaftliche Messungen und Run-Records verbleiben im Lab. Die Versionsübersicht und die Feedbackfragen dienen der explorativen Nutzerevaluation, nicht einem verblindeten Vergleich. Öffentliche URLs erst nach Merge, erfolgreichem Deployment und Live-Test als verifiziert behandeln.

## Mathematik (EXP-002) und Zustandsautomaten (EXP-003)

Auftrag des Human Maintainers zur Ergänzung der beiden neben SQL fehlenden Beispiele, Issue #10. Die Ergänzung wird als Veröffentlichungsauftrag für die bereits als nicht schutzbedürftig bereitgestellten Beispiele verstanden. Quell-Commit im Learning Media Lab: `4be6118140545a3184647e51b17716441bd0fd74`. Nur die drei HTML-Ausgaben, keine Original-PDFs oder weiteren Lab-Artefakte.

- EXP-002: Uebungsblatt11.pdf, Diskrete Mathematik, Kombinatorik/Folgen. V1 explorativer A-naher Rohoutput, V2 Korrekturfassung desselben Laufs nach KI-Review (MathML-Zeichen und dokumentierte Textnormalisierung); kein zweiter Modelllauf.
- EXP-003: GdI_Uebung_04.pdf, Grundlagen der Informatik, Übungsaufgaben 4, Prof. Dr. Gogol-Döring. V1 explorativer A-naher Rohoutput, keine Korrekturfassung erforderlich.

Alle HTML-Fassungen unverändert, keine fachliche oder WCAG-Freigabe. Lab-CI berichtet bei diesen Beispielen color-contrast-incomplete-Befunde für mathematische Zeichen; diese sind von Verstößen zu unterscheiden und wurden im unabhängigen Lab-Review manuell geprüft. Keine AT-/Nutzertests behauptet. Wissenschaftliche Run-Records verbleiben im Lab. Die URLs sind erst nach Merge und erfolgreichem Deployment nutzbar; öffentlicher Test separat.
