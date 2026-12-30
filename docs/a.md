# sobis

sobis is a small Python tool for gzip trace on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

sobis: compact http utility for gzip trace (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m sobis input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--max N` | stop after N requests |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

## Why

Two details cause most bugs here. First, a CORS preflight is only sent for non-simple methods or headers. Second, Vary: Origin is needed when the allowed origin depends on the request.

## Edge cases it handles

- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- A 304 response carries no body, so validators matter.
- Redirects drop or keep the method depending on the status code.
- Header names are case-insensitive but some proxies still mangle them.

## FAQ

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

A CORS preflight is only sent for non-simple methods or headers. Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included. A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code. Header names are case-insensitive but some proxies still mangle them.

## Example report

```
sobis: request 1: ok - a CORS preflight is only sent for non-simple methods or head
sobis: request 2: fix - Vary: Origin is needed when the allowed origin depends on th
sobis: request 3: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
sobis: request 4: fix - a 304 response carries no body, so validators matter
sobis: request 5: warn - redirects drop or keep the method depending on the status co
sobis: request 6: warn - header names are case-insensitive but some proxies still man
sobis: request 7: fix - a CORS preflight is only sent for non-simple methods or head
sobis: request 8: fix - Vary: Origin is needed when the allowed origin depends on th
sobis: request 9: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
