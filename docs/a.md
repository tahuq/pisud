# qixov

qixov handles address score for email addresses and headers with no configuration and no third-party packages.

qixov - address score for email addresses and headers, in Python


## Running it

```sh
python -m qixov sample.email
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Notes on email addresses and headers

Display names with commas must be quoted. The local part is case-sensitive by spec but almost never in practice. Plus addressing (user+tag) is supported by many providers but not all. A valid syntax says nothing about whether the mailbox exists. Internationalized addresses need SMTPUTF8 support end to end. Header lines must be folded under 998 characters.

## Sample output

```
qixov [repair] address #1: display names with commas must be quoted
qixov [pass] address #2: the local part is case-sensitive by spec but almost never in
qixov [note] address #3: plus addressing (user+tag) is supported by many providers bu
qixov [repair] address #4: a valid syntax says nothing about whether the mailbox exists
```
