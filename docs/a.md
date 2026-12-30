# rehum

rehum is a Python utility that inspects email addresses and headers for plus trace issues and returns a precise exit code.

rehum - plus trace for email addresses and headers, in Python


## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m rehum sample.email
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- The local part is case-sensitive by spec but almost never in practice.
- Plus addressing (user+tag) is supported by many providers but not all.
- Display names with commas must be quoted.

## Helping out

Bug reports with a tiny reproducing address get fixed first.

## Sample output

```
rehum [note] address #1: internationalized addresses need SMTPUTF8 support end to end
rehum [repair] address #2: header lines must be folded under 998 characters
rehum [note] address #3: the local part is case-sensitive by spec but almost never in
rehum [pass] address #4: plus addressing (user+tag) is supported by many providers bu
rehum [repair] address #5: display names with commas must be quoted
rehum [repair] address #6: a valid syntax says nothing about whether the mailbox exists
rehum [note] address #7: internationalized addresses need SMTPUTF8 support end to end
rehum [note] address #8: header lines must be folded under 998 characters
```

## History

- v0.1.0: initial tagged release.
