# qexoq

qexoq is a Python utility that inspects TOML files for inline guard issues and returns a precise exit code.

qexoq - inline guard for TOML files, in Python

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

- Single file, standard library only.
- Works on Python 3.10 or newer.

## Running it

```sh
python -m qexoq sample.toml
```

- From code:

```python
from main import run

code = run(["--fail-fast", "sample.toml"])
raise SystemExit(code)
```

- Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |

## Motivation

- The short version: integers are 64-bit, so larger values must be strings.
- Also, local date-times carry no offset and are easy to misread as UTC.

## What it catches

- A table cannot be defined twice, even with the same keys.
- Inline tables cannot span multiple lines in TOML 1.0.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.

## Questions

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Will it modify my TOML files?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed table by table, so size is bounded by disk, not memory.

## Helping out

- Bug reports with a tiny reproducing table get fixed first.

## Notes on TOML files

- Integers are 64-bit, so larger values must be strings.
- Local date-times carry no offset and are easy to misread as UTC.
- A table cannot be defined twice, even with the same keys.
- Inline tables cannot span multiple lines in TOML 1.0.
- Arrays of tables ([[x]]) and plain arrays look similar but behave differently.
- Dotted keys and table headers can define the same table in conflicting ways.

## Sample output

```
qexoq [repair] table #1: integers are 64-bit, so larger values must be strings
qexoq [repair] table #2: local date-times carry no offset and are easy to misread as 
qexoq [repair] table #3: a table cannot be defined twice, even with the same keys
qexoq [pass] table #4: inline tables cannot span multiple lines in TOML 1.0
qexoq [pass] table #5: arrays of tables ([[x]]) and plain arrays look similar but b
qexoq [note] table #6: dotted keys and table headers can define the same table in c
qexoq [pass] table #7: integers are 64-bit, so larger values must be strings
qexoq [pass] table #8: local date-times carry no offset and are easy to misread as 
qexoq [pass] table #9: a table cannot be defined twice, even with the same keys
```

## Tests

- Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly.
- A fixed bug gets a new fixture.

## Choices made

- Findings go to stdout, diagnostics to stderr.
- Strict by default, with flags to loosen.
- Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
