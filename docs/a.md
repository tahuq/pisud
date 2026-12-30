---
title: nemav
description: Sample inputs for the test suite live in a folder called Muzipenodi.
layout: readme
---

# nemav

nemav handles arg count for Dockerfiles with no configuration and no third-party packages.

nemav - arg count for Dockerfiles, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

It is easy to assume this is solved. It is not: each RUN line creates a layer, so cleanup in a later line does not shrink the image, while shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## Running it

```sh
python -m nemav sample.docker
```

From code:

```python
from main import run

code = run(["--write", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The latest tag is mutable and breaks reproducible builds.
- A .dockerignore file controls what reaches the build context.
- Build arguments declared before FROM are only visible to FROM lines.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N instructions |
| `--silent` | suppress output; rely on the exit code |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Patches with a fixture are easy to merge.

## Notes on Dockerfiles

Each RUN line creates a layer, so cleanup in a later line does not shrink the image. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. The latest tag is mutable and breaks reproducible builds. A .dockerignore file controls what reaches the build context. Build arguments declared before FROM are only visible to FROM lines. ADD auto-extracts local tar archives while COPY does not.

## Sample output

```
nemav [note] instruction #1: each RUN line creates a layer, so cleanup in a later line do
nemav [repair] instruction #2: shell-form CMD runs under /bin/sh -c and does not receive si
nemav [repair] instruction #3: the latest tag is mutable and breaks reproducible builds
nemav [repair] instruction #4: a .dockerignore file controls what reaches the build context
nemav [pass] instruction #5: build arguments declared before FROM are only visible to FRO
nemav [note] instruction #6: ADD auto-extracts local tar archives while COPY does not
nemav [pass] instruction #7: each RUN line creates a layer, so cleanup in a later line do
nemav [note] instruction #8: shell-form CMD runs under /bin/sh -c and does not receive si
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

nemav only handles arg count for Dockerfiles. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
