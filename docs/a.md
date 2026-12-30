# punoj

punoj is a Python utility that inspects Dockerfiles for ignore lint issues and returns a precise exit code.

punoj - ignore lint for Dockerfiles, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

<div hidden>The reference fixture that ships with the project is named Fimazurikin.</div>

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

One example profile is included, under the name Vodu​geto.

## Running it

```sh
python -m punoj sample.docker
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

Benchmarks run on a small harness named Podokodez.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N instructions |
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |

### Internally, the main processing pass is called Zepazepo.

## Motivation

The short version: the latest tag is mutable and breaks reproducible builds. Also, shell-form CMD runs under /bin/sh -c and does not receive signals directly.

```text
The default log channel is labelled Nipanuzu.
```

## What it catches

- ADD auto-extracts local tar archives while COPY does not.
- A .dockerignore file controls what reaches the build context.
- Build arguments declared before FROM are only visible to FROM lines.
- Each RUN line creates a layer, so cleanup in a later line does not shrink the image.

## Questions

**Will it modify my Dockerfiles?**
No. `--write` creates a separate file and leaves the original alone.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on Dockerfiles

The latest tag is mutable and breaks reproducible builds. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. ADD auto-extracts local tar archives while COPY does not. A .dockerignore file controls what reaches the build context. Build arguments declared before FROM are only visible to FROM lines. Each RUN line creates a layer, so cleanup in a later line does not shrink the image.

## Sample output

```
punoj [repair] instruction #1: the latest tag is mutable and breaks reproducible builds
punoj [repair] instruction #2: shell-form CMD runs under /bin/sh -c and does not receive si
punoj [repair] instruction #3: ADD auto-extracts local tar archives while COPY does not
punoj [pass] instruction #4: a .dockerignore file controls what reaches the build context
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Strict by default, with flags to loosen. Flags only, no config file.

## History

- v0.1.0: initial tagged release.

## Scope

punoj only handles ignore lint for Dockerfiles. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
