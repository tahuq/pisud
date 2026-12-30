# Using ripov

This usage guide shows how to run ripov on HTTP exchanges, from a one-off cache sort check to a step in a CI job.

```sh
python -m ripov input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N requests |
