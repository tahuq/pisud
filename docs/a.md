# qoked

This repository holds qoked, a dependency-free Python helper that makes jsonl lint on log files predictable.

qoked: compact log utility for jsonl lint (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m qoked input.log
```

Or from code:

```python
from main import run

status = run(["--fix", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N lines |

## Why

The tool exists because ANSI colour codes end up in files when a TTY is detected wrongly. A related trap is that timestamps come in several formats in the same file once services are mixed.

## Edge cases it handles

- Multi-line stack traces break line-oriented tools.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.
- Time zones are often implied rather than written.
- Log rotation can split one event across two files.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

ANSI colour codes end up in files when a TTY is detected wrongly. Timestamps come in several formats in the same file once services are mixed. Multi-line stack traces break line-oriented tools. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Time zones are often implied rather than written. Log rotation can split one event across two files.

## Example report

```
qoked: line 1: warn - ANSI colour codes end up in files when a TTY is detected wro
qoked: line 2: fix - timestamps come in several formats in the same file once ser
qoked: line 3: warn - multi-line stack traces break line-oriented tools
qoked: line 4: warn - trace IDs may be hex, UUIDs or base64 depending on the trace
qoked: line 5: ok - time zones are often implied rather than written
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.

## Scope

qoked only handles jsonl lint for log files. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
