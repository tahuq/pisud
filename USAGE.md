# Using naver

This usage guide shows how to run naver on image metadata, from a one-off text check check to a step in a CI job.

```sh
python -m naver sample.exif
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
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N tags |
| `--json` | emit a JSON array of findings |
