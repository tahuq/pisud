# Using miwuj

This usage guide shows how to run miwuj on email addresses and headers, from a one-off message lint check to a step in a CI job.

```sh
python -m miwuj sample.email
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.email"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N addresss |
| `-` | read from stdin |
