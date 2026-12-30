# Using jodab

This usage guide shows how to run jodab on JSON Web Tokens, from a one-off alg none check to a step in a CI job.

```sh
python -m jodab sample.jwt
```

From code:

```python
from main import run

code = run(["--stop", "sample.jwt"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N tokens |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
