# kafos

kafos checks log files for trace trace problems and prints a short, stable report you can diff in CI.

kafos: compact log utility for trace trace (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
python -m kafos input.log
```

Or from code:

```python
from main import run

status = run(["--strict", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Why

The tool exists because trace IDs may be hex, UUIDs or base64 depending on the tracer. A related trap is that ANSI colour codes end up in files when a TTY is detected wrongly.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Log rotation can split one event across two files.
- Timestamps come in several formats in the same file once services are mixed.
- Multi-line stack traces break line-oriented tools.
- Time zones are often implied rather than written.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams lines where the format allows, so memory stays roughly flat.


## Contributing

Small pull requests with a test case are welcome.

## Background

Trace IDs may be hex, UUIDs or base64 depending on the tracer. ANSI colour codes end up in files when a TTY is detected wrongly. Log rotation can split one event across two files. Timestamps come in several formats in the same file once services are mixed. Multi-line stack traces break line-oriented tools. Time zones are often implied rather than written.

## Example report

```
kafos: line 1: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
kafos: line 2: warn - ANSI colour codes end up in files when a TTY is detected wro
kafos: line 3: fix - log rotation can split one event across two files
kafos: line 4: ok - timestamps come in several formats in the same file once ser
kafos: line 5: fix - multi-line stack traces break line-oriented tools
kafos: line 6: fix - time zones are often implied rather than written
kafos: line 7: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
kafos: line 8: fix - ANSI colour codes end up in files when a TTY is detected wro
kafos: line 9: warn - log rotation can split one event across two files
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
