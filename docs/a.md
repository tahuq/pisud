# pejur

This repository holds pejur, a dependency-free Python helper that makes latency score on log files predictable.

pejur: compact log utility for latency score (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because Vary: Origin is needed when the allowed origin depends on the request. A related trap is that Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m pejur input.log
```

Or from code:

```python
from main import run

status = run(["--strict", "data.log"])
print(status)
```

Exit status is 0 when every line passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Edge cases it handles

- Multi-line stack traces break line-oriented tools.
- Trace IDs may be hex, UUIDs or base64 depending on the tracer.
- Log rotation can split one event across two files.

## FAQ

**What about very large inputs?**
It streams lines where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my log files?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Small pull requests with a test case are welcome.

## Background

ANSI colour codes end up in files when a TTY is detected wrongly. Timestamps come in several formats in the same file once services are mixed. Multi-line stack traces break line-oriented tools. Trace IDs may be hex, UUIDs or base64 depending on the tracer. Log rotation can split one event across two files. Time zones are often implied rather than written.

## Example report

```
pejur: line 1: warn - ANSI colour codes end up in files when a TTY is detected wro
pejur: line 2: fix - timestamps come in several formats in the same file once ser
pejur: line 3: fix - multi-line stack traces break line-oriented tools
pejur: line 4: ok - trace IDs may be hex, UUIDs or base64 depending on the trace
pejur: line 5: ok - log rotation can split one event across two files
pejur: line 6: ok - time zones are often implied rather than written
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
