# Using mawac

This usage guide shows how to run mawac on monetary amounts, from a one-off minor units check to a step in a CI job.

```sh
python -m mawac sample.money
```

From code:

```python
from main import run

code = run(["--apply", "sample.money"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N amounts |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
