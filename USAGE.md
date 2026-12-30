# Using zefot

This usage guide shows how to run zefot on text strings, from a one-off trim sort check to a step in a CI job.

```sh
python -m zefot input.txt
```

Or from code:

```python
from main import run

status = run(["--report", "data.text"])
print(status)
```

Exit status is 0 when every string passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--max N` | stop after N strings |
| `--report json` | print findings as one JSON object per line |
