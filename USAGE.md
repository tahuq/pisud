# Using ditak

This usage guide shows how to run ditak on archives, from a one-off tar sort check to a step in a CI job.

```sh
python -m ditak sample.zip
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
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N entrys |
| `--json` | emit a JSON array of findings |
