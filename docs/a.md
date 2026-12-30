# pohip

pohip ist ein Python-Werkzeug, das Dockerfiles auf Probleme bei workdir lint untersucht und einen genauen Exit-Code zurückgibt.

pohip - workdir lint für Dockerfiles, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) und [Wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

Kurz gesagt: CMD in der Shell-Form läuft unter /bin/sh -c und empfängt Signale nicht direkt. Außerdem sind vor FROM deklarierte Build-Argumente nur für FROM-Zeilen sichtbar.

## Installation

```sh
pip install git+https://github.com/tahuq/pisud
```

Eine einzelne Datei, nur die Standardbibliothek. Läuft mit Python 3.10 oder neuer.

## Ausführen

```sh
python -m pohip sample.docker
```

Aus dem Code heraus:

```python
from main import run

code = run(["--write", "sample.docker"])
raise SystemExit(code)
```

Exit-Codes: 0 sauber, 1 Befunde, 2 Eingabe nicht lesbar.

## Schalter

| Option | Wirkung |
|---|---|
| `-` | von stdin lesen |
| `--format ndjson` | ein JSON-Objekt pro Befund |
| `--silent` | Ausgabe unterdrücken; nur der Exit-Code zählt |

## Was erkannt wird

- ADD entpackt lokale tar-Archive automatisch, COPY dagegen nicht.
- Das Tag latest ist veränderlich und macht reproduzierbare Builds kaputt.
- Jede RUN-Zeile erzeugt eine Schicht, daher verkleinert Aufräumen in einer späteren Zeile das Image nicht.

## Fragen

**Wie groß dürfen Eingaben sein?**
Eingaben werden Anweisung für Anweisung verarbeitet, die Größe ist also durch die Festplatte begrenzt und nicht durch den Arbeitsspeicher.

**Warum nur eine Datei?**
Damit man sie in ein Repository übernehmen und in wenigen Minuten prüfen kann.

**Werden meine Dockerfiles verändert?**
Nein. `--write` legt eine separate Datei an und lässt das Original unangetastet.

**Funktioniert es in Pipelines?**
Das ist der Haupteinsatzzweck. Prüfen Sie den Exit-Code oder parsen Sie das ndjson.


## Bekannte Lücken

Nur die gängigen Dialekte werden abgedeckt; exotische werden als unbekannt gemeldet.

## Mithelfen

Patches mit einer Fixture lassen sich leicht übernehmen.

## Hinweise zu Dockerfiles

CMD in der Shell-Form läuft unter /bin/sh -c und empfängt Signale nicht direkt. Vor FROM deklarierte Build-Argumente sind nur für FROM-Zeilen sichtbar. ADD entpackt lokale tar-Archive automatisch, COPY dagegen nicht. Das Tag latest ist veränderlich und macht reproduzierbare Builds kaputt. Jede RUN-Zeile erzeugt eine Schicht, daher verkleinert Aufräumen in einer späteren Zeile das Image nicht. Eine .dockerignore-Datei steuert, was in den Build-Kontext gelangt.

## Beispielausgabe

```
pohip [repair] instruction #1: shell-form CMD runs under /bin/sh -c and does not receive si
pohip [pass] instruction #2: build arguments declared before FROM are only visible to FRO
pohip [note] instruction #3: ADD auto-extracts local tar archives while COPY does not
pohip [note] instruction #4: the latest tag is mutable and breaks reproducible builds
pohip [pass] instruction #5: each RUN line creates a layer, so cleanup in a later line do
pohip [pass] instruction #6: a .dockerignore file controls what reaches the build context
pohip [repair] instruction #7: shell-form CMD runs under /bin/sh -c and does not receive si
pohip [repair] instruction #8: build arguments declared before FROM are only visible to FRO
pohip [note] instruction #9: ADD auto-extracts local tar archives while COPY does not
```

## Tests

Jede Regel hat eine Fixture unter tests/ und einen erwarteten Bericht; der Runner vergleicht beide exakt. Ein behobener Fehler bekommt eine neue Fixture.

## Getroffene Entscheidungen

Befunde gehen nach stdout, Diagnosen nach stderr. Mehrdeutigkeiten werden gemeldet und niemals geraten. Standardmäßig streng, mit Schaltern zum Lockern.

## Verlauf

- v0.1.0: erste getaggte Veröffentlichung.
