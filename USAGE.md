# Using dadaq

This usage guide shows how to run dadaq on SQL statements, from a one-off seq scan check to a step in a CI job.

```sh
python -m dadaq input.sql
```

Or from code:

```python
from main import run

status = run(["--fix", "data.sql"])
print(status)
```

Exit status is 0 when every statement passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N statements |
| `--strict` | fail on the first problem instead of collecting all of them |
