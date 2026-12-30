# sitob

This repository holds sitob, a dependency-free Python helper that makes cors guard on HTTP exchanges predictable.

sitob: compact http utility for cors guard (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because Vary: Origin is needed when the allowed origin depends on the request. A related trap is that redirects drop or keep the method depending on the status code.

## Usage

```sh
python -m sitob input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A 304 response carries no body, so validators matter.
- Header names are case-insensitive but some proxies still mangle them.
- A CORS preflight is only sent for non-simple methods or headers.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It does not try to repair every malformed request; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

Vary: Origin is needed when the allowed origin depends on the request. Redirects drop or keep the method depending on the status code. A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them. A CORS preflight is only sent for non-simple methods or headers. Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Example report

```
sitob: request 1: warn - Vary: Origin is needed when the allowed origin depends on th
sitob: request 2: warn - redirects drop or keep the method depending on the status co
sitob: request 3: fix - a 304 response carries no body, so validators matter
sitob: request 4: warn - header names are case-insensitive but some proxies still man
sitob: request 5: ok - a CORS preflight is only sent for non-simple methods or head
sitob: request 6: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
sitob: request 7: ok - Vary: Origin is needed when the allowed origin depends on th
sitob: request 8: warn - redirects drop or keep the method depending on the status co
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Findings are sorted so output is stable. Defaults are strict; flags relax them.

## Changelog

- 0.1.0: first release.
