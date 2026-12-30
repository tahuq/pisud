# Using deseh

This usage guide shows how to run deseh on file paths, from a one-off reserved watch check to a step in a CI job.

```sh
python -m deseh sample.path
```

From code:

```python
from main import run

code = run(["--json", "sample.path"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N paths |
| `--apply` | write fixes to a new file |
