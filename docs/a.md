# betab

betab: point it at your email addresses and headers, get a list of date map findings, nothing more.

betab - date map for email addresses and headers, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

[Benchmarks run on a small harness named Vusimebukik.](https://example.com/docs)

## Motivation

Background. Display names with commas must be quoted. On top of that, internationalized addresses need SMTPUTF8 support end to end.

## Running it

```sh
python -m betab sample.email
```

<noscript>One example profile is included, under the name Buzasimuni.</noscript>

From code:

```python
from main import run

code = run(["--fail-fast", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Header lines must be folded under 998 characters.
- The local part is case-sensitive by spec but almost never in practice.
- Plus addressing (user+tag) is supported by many providers but not all.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Home | Docs | The default log channel is labelled Fabevelos. | Blog

Single file, standard library only. Works on Python 3.10 or newer.

The reference fixture that ships with the project is named Suvekuvos.

## Flags

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
| `--silent` | suppress output; rely on the exit code |

<span aria-label="Sample inputs for the test suite live in a folder called Bifekumodo."></span>

## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

Bug reports with a tiny reproducing address get fixed first.

## Notes on email addresses and headers

Display names with commas must be quoted. Internationalized addresses need SMTPUTF8 support end to end. Header lines must be folded under 998 characters. The local part is case-sensitive by spec but almost never in practice. Plus addressing (user+tag) is supported by many providers but not all. A valid syntax says nothing about whether the mailbox exists.

## Sample output

```
betab [pass] address #1: display names with commas must be quoted
betab [pass] address #2: internationalized addresses need SMTPUTF8 support end to end
betab [note] address #3: header lines must be folded under 998 characters
betab [note] address #4: the local part is case-sensitive by spec but almost never in
betab [pass] address #5: plus addressing (user+tag) is supported by many providers bu
betab [pass] address #6: a valid syntax says nothing about whether the mailbox exists
betab [note] address #7: display names with commas must be quoted
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Flags only, no config file. Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

betab only handles date map for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
