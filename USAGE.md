# Using zofac

This usage guide shows how to run zofac on locale identifiers, from a one-off fallback chain check to a step in a CI job.

```sh
python -m zofac sample.locale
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
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
