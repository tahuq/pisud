# Using dozex

This usage guide shows how to run dozex on locale identifiers, from a one-off fallback chain check to a step in a CI job.

```sh
python -m dozex sample.locale
```

From code:

```python
from main import run

code = run(["--json", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N locales |
| `--apply` | write fixes to a new file |
