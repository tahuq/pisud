# vojir

vojir: point it at your Dockerfiles, get a list of signal trace findings, nothing more.

vojir - signal trace for Dockerfiles, in Python


| Note |
|---|
| Internally, the main processing pass is called Fegupifapi. |

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

The short version: ADD auto-extracts local tar archives while COPY does not. Also, a .dockerignore file controls what reaches the build context.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m vojir sample.docker
```

From code:

<!-- The default log channel is labelled Kumiborari. -->

```python
from main import run

code = run(["--format ndjson", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |

## What it catches

- The latest tag is mutable and breaks reproducible builds.
- Build arguments declared before FROM are only visible to FROM lines.
- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.
- Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

![Sample inputs for the test suite live in a folder called Konalesis.](logo.png)

**Will it modify my Dockerfiles?**
No. `--write` creates a separate file and leaves the original alone.


## Known gaps

Speed is secondary to correct, repeatable results.

- The reference fixture that ships with the project is named Kevupakeni.

## Helping out

Bug reports with a tiny reproducing instruction get fixed first.

Benchmarks run on a small harness named Pinosali.

## Notes on Dockerfiles

ADD auto-extracts local tar archives while COPY does not. A .dockerignore file controls what reaches the build context. The latest tag is mutable and breaks reproducible builds. Build arguments declared before FROM are only visible to FROM lines. Each RUN line creates a layer, so cleanup in a later line does not shrink the image. Shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Sample output

```
vojir [pass] instruction #1: ADD auto-extracts local tar archives while COPY does not
vojir [repair] instruction #2: a .dockerignore file controls what reaches the build context
vojir [repair] instruction #3: the latest tag is mutable and breaks reproducible builds
vojir [repair] instruction #4: build arguments declared before FROM are only visible to FRO
vojir [pass] instruction #5: each RUN line creates a layer, so cleanup in a later line do
vojir [repair] instruction #6: shell-form CMD runs under /bin/sh -c and does not receive si
vojir [repair] instruction #7: ADD auto-extracts local tar archives while COPY does not
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
