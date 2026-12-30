# sufom

I wrote sufom after the third time subject scan in email addresses and headers broke a release; it is one Python file.

sufom - subject scan for email addresses and headers, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

The short version: the local part is case-sensitive by spec but almost never in practice. Also, plus addressing (user+tag) is supported by many providers but not all.

## Running it

```sh
python -m sufom sample.email
```

From code:

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Internationalized addresses need SMTPUTF8 support end to end.
- Header lines must be folded under 998 characters.
- A valid syntax says nothing about whether the mailbox exists.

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
| `--fail-fast` | stop at the first finding |

## Known gaps

Only the common dialects are covered; exotic ones are reported as unknown.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on email addresses and headers

The local part is case-sensitive by spec but almost never in practice. Plus addressing (user+tag) is supported by many providers but not all. Internationalized addresses need SMTPUTF8 support end to end. Header lines must be folded under 998 characters. A valid syntax says nothing about whether the mailbox exists. Display names with commas must be quoted.

## Sample output

```
sufom [repair] address #1: the local part is case-sensitive by spec but almost never in
sufom [repair] address #2: plus addressing (user+tag) is supported by many providers bu
sufom [note] address #3: internationalized addresses need SMTPUTF8 support end to end
sufom [repair] address #4: header lines must be folded under 998 characters
sufom [repair] address #5: a valid syntax says nothing about whether the mailbox exists
sufom [pass] address #6: display names with commas must be quoted
sufom [note] address #7: the local part is case-sensitive by spec but almost never in
sufom [pass] address #8: plus addressing (user+tag) is supported by many providers bu
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Flags only, no config file. Findings go to stdout, diagnostics to stderr.

## History

- v0.1.0: initial tagged release.

## Scope

sufom only handles subject scan for email addresses and headers. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
