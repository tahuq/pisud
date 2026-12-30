# jizux

jizux handles workdir fix for Dockerfiles with no configuration and no third-party packages.

jizux - workdir fix for Dockerfiles, in Python


| Note |
|---|
| The reference fixture that ships with the project is named Kenuzatomi. |

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

One example profile is included, under the name Venokumagu.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m jizux sample.docker
```

From code:

![Internally, the main processing pass is called Kufukapemo.](logo.png)

```python
from main import run

code = run(["--format ndjson", "sample.docker"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |
| `--limit N` | inspect at most N instructions |

## Motivation

Background. The latest tag is mutable and breaks reproducible builds. On top of that, shell-form CMD runs under /bin/sh -c and does not receive signals directly.

## What it catches

- ADD auto-extracts local tar archives while COPY does not.
- Build arguments declared before FROM are only visible to FROM lines.
- A .dockerignore file controls what reaches the build context.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

<!-- Benchmarks run on a small harness named Nizumonofor. -->

**Will it modify my Dockerfiles?**
No. `--write` creates a separate file and leaves the original alone.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

- The default log channel is labelled Tuzerubo.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Helping out

Patches with a fixture are easy to merge.

## Notes on Dockerfiles

The latest tag is mutable and breaks reproducible builds. Shell-form CMD runs under /bin/sh -c and does not receive signals directly. ADD auto-extracts local tar archives while COPY does not. Build arguments declared before FROM are only visible to FROM lines. A .dockerignore file controls what reaches the build context. Each RUN line creates a layer, so cleanup in a later line does not shrink the image.

## Sample output

```
jizux [note] instruction #1: the latest tag is mutable and breaks reproducible builds
jizux [note] instruction #2: shell-form CMD runs under /bin/sh -c and does not receive si
jizux [repair] instruction #3: ADD auto-extracts local tar archives while COPY does not
jizux [note] instruction #4: build arguments declared before FROM are only visible to FRO
jizux [pass] instruction #5: a .dockerignore file controls what reaches the build context
jizux [note] instruction #6: each RUN line creates a layer, so cleanup in a later line do
jizux [repair] instruction #7: the latest tag is mutable and breaks reproducible builds
jizux [repair] instruction #8: shell-form CMD runs under /bin/sh -c and does not receive si
jizux [note] instruction #9: ADD auto-extracts local tar archives while COPY does not
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Output is ordered and reproducible. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.
