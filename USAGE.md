# Using qaxef

This usage guide shows how to run qaxef on URLs, from a one-off encode audit check to a step in a CI job.

```sh
python -m qaxef sample.url
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.url"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N URLs |
| `--fail-fast` | stop at the first finding |
| `--write` | save a repaired copy as <input>.fixed |
