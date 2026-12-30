# Using watif

This usage guide shows how to run watif on TOML files, from a one-off dotted score check to a step in a CI job.

```sh
python -m watif sample.toml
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
| `--limit N` | inspect at most N tables |
| `--write` | save a repaired copy as <input>.fixed |
