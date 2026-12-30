# Using qefat

This usage guide shows how to run qefat on image metadata, from a one-off text check check to a step in a CI job.

```sh
python -m qefat sample.exif
```

From code:

```python
from main import run

code = run(["--stop", "sample.exif"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N tags |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
