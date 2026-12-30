# wuniw

wuniw checks HTTP exchanges for gzip score problems and prints a short, stable report you can diff in CI.

wuniw: compact http utility for gzip score (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: a 304 response carries no body, so validators matter, and redirects drop or keep the method depending on the status code.

## Usage

```sh
python -m wuniw input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Vary: Origin is needed when the allowed origin depends on the request.
- A CORS preflight is only sent for non-simple methods or headers.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- Header names are case-insensitive but some proxies still mangle them.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |

## Limitations

It does not try to repair every malformed request; it reports what it cannot handle.

## Contributing

Small pull requests with a test case are welcome.

## Background

A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code. Vary: Origin is needed when the allowed origin depends on the request. A CORS preflight is only sent for non-simple methods or headers. Access-Control-Allow-Origin cannot be '*' when credentials are included. Header names are case-insensitive but some proxies still mangle them.

## Example report

```
wuniw: request 1: ok - a 304 response carries no body, so validators matter
wuniw: request 2: ok - redirects drop or keep the method depending on the status co
wuniw: request 3: warn - Vary: Origin is needed when the allowed origin depends on th
wuniw: request 4: warn - a CORS preflight is only sent for non-simple methods or head
wuniw: request 5: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
wuniw: request 6: fix - header names are case-insensitive but some proxies still man
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.

## Scope

wuniw only handles gzip score for HTTP exchanges. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
