# Using vabut

This usage guide shows how to run vabut on file paths, from a one-off drive count check to a step in a CI job.

```sh
python -m vabut sample.path
```

From code:

```python
from main import run

code = run(["--apply", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N paths |
| `--stop` | halt after the first failing check |
