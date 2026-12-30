# Using sobis

This usage guide shows how to run sobis on HTTP exchanges, from a one-off gzip trace check to a step in a CI job.

```sh
python -m sobis input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
