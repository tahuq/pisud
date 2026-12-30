# Using buqiv

This usage guide shows how to run buqiv on HTTP exchanges, from a one-off keepalive sort check to a step in a CI job.

```sh
python -m buqiv input.http
```

Or from code:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N requests |
| `--fix` | write a corrected copy next to the input |
