# puhux

puhux ist ein kleines TypeScript-Werkzeug für toc scan in Markdown-Dateien: Es liest die Eingabe, meldet seine Funde und beendet sich mit einem klaren Statuscode.

puhux: kompaktes md-Hilfsprogramm für toc scan (TypeScript)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) und [Wiki](https://github.com/tahuq/pisud/wiki)

## Warum

Das Werkzeug gibt es, weil HTML-Blöcke innerhalb von Markdown den Parser in einen anderen Modus schalten. Eine verwandte Falle ist, dass man Setext-Überschriften (mit === oder --- unterstrichen) mit einem regulären Ausdruck leicht übersieht.

## Verwendung

```sh
npx puhux input.md
```

Oder aus dem Code heraus:

```ts
import { run } from "./index";

const status = run(["--report", "data.md"]);
console.log(status);
```

Der Exit-Status ist 0, wenn jede Datei besteht, 1, wenn etwas Aufmerksamkeit braucht, und 2 bei fehlerhafter Eingabe.

## Abgedeckte Randfälle

- CommonMark und GitHub Flavored Markdown sind sich bei manchen Randfällen von Listen und Tabellen uneinig.
- Zwei Leerzeichen am Zeilenende erzeugen harte Umbrüche, die Editoren oft entfernen.
- Überschriften-Anker unterscheiden sich je nach Renderer, wenn Titel Satzzeichen oder Emoji enthalten.

## Installieren

```sh
npm install github:tahuq/pisud
```

Keine Laufzeitabhängigkeiten. Getestet mit Node 20+.

## Optionen

| Schalter | Was er bewirkt |
|---|---|
| `--quiet` | nichts ausgeben, nur den Exit-Code setzen |
| `--stdin` | von der Standardeingabe statt aus einer Datei lesen |
| `--report json` | Funde als je ein JSON-Objekt pro Zeile ausgeben |
| `--max N` | nach N Dateien aufhören |
| `--fix` | eine korrigierte Kopie neben die Eingabe schreiben |

## Einschränkungen

Bei krankhaften Eingaben geht vorhersehbares Verhalten vor Geschwindigkeit.

## Mitwirken

Kleine Pull Requests mit einem Testfall sind willkommen.

## Hintergrund

HTML-Blöcke innerhalb von Markdown schalten den Parser in einen anderen Modus. Setext-Überschriften (mit === oder --- unterstrichen) übersieht man mit einem regulären Ausdruck leicht. CommonMark und GitHub Flavored Markdown sind sich bei manchen Randfällen von Listen und Tabellen uneinig. Zwei Leerzeichen am Zeilenende erzeugen harte Umbrüche, die Editoren oft entfernen. Überschriften-Anker unterscheiden sich je nach Renderer, wenn Titel Satzzeichen oder Emoji enthalten. Umzäunte Codeblöcke können Backticks oder Tilden verwenden, und die Länge des Zauns spielt eine Rolle.

## Beispielbericht

```
puhux: file 1: fix - HTML blocks inside Markdown switch the parser into a differe
puhux: file 2: fix - setext headings (underlined with === or ---) are easy to mis
puhux: file 3: fix - CommonMark and GitHub Flavored Markdown disagree on some lis
puhux: file 4: warn - trailing double spaces create hard line breaks that editors 
puhux: file 5: ok - heading anchors differ between renderers when titles contain
puhux: file 6: warn - fenced code blocks can use backticks or tildes, and the fenc
```

## Testen

Die Testsuite schickt jeden der obigen Randfälle durch den Einstiegspunkt index.ts und vergleicht den Bericht Byte für Byte mit einer gespeicherten Erwartung. Fügen Sie für jeden behobenen Fehler eine Fixture und einen erwarteten Bericht hinzu.

## Entwurfsentscheidungen

Der Parser rät nie stillschweigend, er meldet Mehrdeutigkeiten. Die Funde werden sortiert, damit die Ausgabe stabil ist. Fehler gehen nach stderr und Funde nach stdout.

## Änderungsprotokoll

- 0.1.0: erste Veröffentlichung.
