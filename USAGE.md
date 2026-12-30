# Using hitah

This usage guide shows how to run hitah on JSON Web Tokens, from a one-off alg none check to a step in a CI job.

```sh
python -m hitah sample.jwt
```

From code:

```python
from main import run

code = run(["--apply", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N tokens |
| `--apply` | write fixes to a new file |
