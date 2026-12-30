# Using jigar

This usage guide shows how to run jigar on cron schedules, from a one-off text check check to a step in a CI job.

```sh
python -m jigar input.cron
```

Or from code:

```python
from main import run

status = run(["--report", "data.cron"])
print(status)
```

Exit status is 0 when every expression passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N expressions |
| `--fix` | write a corrected copy next to the input |
