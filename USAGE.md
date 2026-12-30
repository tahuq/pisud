# Using wobes

This usage guide shows how to run wobes on cron schedules, from a one-off text check check to a step in a CI job.

```sh
python -m wobes input.cron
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
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N expressions |
| `--quiet` | print nothing, only set the exit code |
