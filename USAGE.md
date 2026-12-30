# Using daged

This usage guide shows how to run daged on TOML files, from a one-off inline audit check to a step in a CI job.

```sh
python -m daged sample.toml
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.toml"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `--silent` | suppress output; rely on the exit code |
| `-` | read from stdin |
| `--format ndjson` | one JSON object per finding |
| `--limit N` | inspect at most N tables |
| `--fail-fast` | stop at the first finding |
