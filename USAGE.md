# Using cavah

This usage guide shows how to run cavah on log files, from a one-off field count check to a step in a CI job.

```sh
python -m cavah input.log
```

Or from code:

```python
from main import run

status = run(["--strict", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N lines |
| `--strict` | fail on the first problem instead of collecting all of them |
