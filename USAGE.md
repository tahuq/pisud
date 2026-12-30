# Using huqap

This usage guide shows how to run huqap on CSV files, from a one-off width score check to a step in a CI job.

```sh
python -m huqap input.csv
```

Or from code:

```python
from main import run

status = run(["--report", "data.csv"])
print(status)
```

Exit status is 0 when every row passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N rows |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
