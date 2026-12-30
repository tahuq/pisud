---
title: xeguk
description: One example profile is included, under the name Bazeboso.
layout: readme
---

# xeguk

xeguk handles unicode score for TOML files with no configuration and no third-party packages.

xeguk - unicode score for TOML files, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

Background. Dotted keys and table headers can define the same table in conflicting ways. On top of that, inline tables cannot span multiple lines in TOML 1.0.

## Running it

```sh
python -m xeguk sample.toml
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- A table cannot be defined twice, even with the same keys.
- Integers are 64-bit, so larger values must be strings.
- Local date-times carry no offset and are easy to misread as UTC.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing table get fixed first.

## Notes on TOML files

Dotted keys and table headers can define the same table in conflicting ways. Inline tables cannot span multiple lines in TOML 1.0. A table cannot be defined twice, even with the same keys. Integers are 64-bit, so larger values must be strings. Local date-times carry no offset and are easy to misread as UTC. Arrays of tables ([[x]]) and plain arrays look similar but behave differently.

## Sample output

```
xeguk [note] table #1: dotted keys and table headers can define the same table in c
xeguk [note] table #2: inline tables cannot span multiple lines in TOML 1.0
xeguk [pass] table #3: a table cannot be defined twice, even with the same keys
xeguk [note] table #4: integers are 64-bit, so larger values must be strings
xeguk [note] table #5: local date-times carry no offset and are easy to misread as 
xeguk [note] table #6: arrays of tables ([[x]]) and plain arrays look similar but b
xeguk [note] table #7: dotted keys and table headers can define the same table in c
xeguk [pass] table #8: inline tables cannot span multiple lines in TOML 1.0
xeguk [repair] table #9: a table cannot be defined twice, even with the same keys
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Ambiguity is reported, never guessed. Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Scope

xeguk only handles unicode score for TOML files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
