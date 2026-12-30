# Using pequh

This usage guide shows how to run pequh on image metadata, from a one-off text check check to a step in a CI job.

```sh
python -m pequh sample.exif
```

From code:

```python
from main import run

code = run(["--json", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N tags |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
