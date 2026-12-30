# Using junub

This usage guide shows how to run junub on locale identifiers, from a one-off script guard check to a step in a CI job.

```sh
python -m junub sample.locale
```

From code:

```python
from main import run

code = run(["--stop", "sample.locale"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N locales |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
