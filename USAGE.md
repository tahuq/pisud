# Using gajiq

This usage guide shows how to run gajiq on email addresses and headers, from a one-off dkim trace check to a step in a CI job.

```sh
python -m gajiq sample.email
```

From code:

```python
from main import run

code = run(["--write", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--limit N` | inspect at most N addresss |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
