# dosol

dosol: point it at your email addresses and headers, get a list of addr audit findings, nothing more.

dosol - addr audit for email addresses and headers, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

It is easy to assume this is solved. It is not: internationalized addresses need SMTPUTF8 support end to end, while display names with commas must be quoted.

## Running it

```sh
python -m dosol sample.email
```

From code:

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Plus addressing (user+tag) is supported by many providers but not all.
- Header lines must be folded under 998 characters.
- The local part is case-sensitive by spec but almost never in practice.
- A valid syntax says nothing about whether the mailbox exists.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `-` | read from stdin |
| `--limit N` | inspect at most N addresss |

## Known gaps

Malformed addresss are flagged, not repaired.

## Helping out

Patches with a fixture are easy to merge.

## Notes on email addresses and headers

Internationalized addresses need SMTPUTF8 support end to end. Display names with commas must be quoted. Plus addressing (user+tag) is supported by many providers but not all. Header lines must be folded under 998 characters. The local part is case-sensitive by spec but almost never in practice. A valid syntax says nothing about whether the mailbox exists.

## Sample output

```
dosol [repair] address #1: internationalized addresses need SMTPUTF8 support end to end
dosol [pass] address #2: display names with commas must be quoted
dosol [repair] address #3: plus addressing (user+tag) is supported by many providers bu
dosol [note] address #4: header lines must be folded under 998 characters
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

dosol only handles addr audit for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest address that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
