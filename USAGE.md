# Using wuvet

This usage guide shows how to run wuvet on archives, from a one-off central sort check to a step in a CI job.

```sh
python -m wuvet sample.zip
```

From code:

```python
from main import run

code = run(["--apply", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N entrys |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
