# nujah

nujah grew out of a script I kept copying between projects to handle hsts diff in HTTP exchanges.

nujah: compact http utility for hsts diff (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: redirects drop or keep the method depending on the status code, and Access-Control-Allow-Origin cannot be '*' when credentials are included.

## Usage

```sh
python -m nujah input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- A 304 response carries no body, so validators matter.
- A CORS preflight is only sent for non-simple methods or headers.
- Vary: Origin is needed when the allowed origin depends on the request.
- Header names are case-insensitive but some proxies still mangle them.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--stdin` | read from standard input instead of a file |
| `--max N` | stop after N requests |

## Limitations

It does not try to repair every malformed request; it reports what it cannot handle.

## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Redirects drop or keep the method depending on the status code. Access-Control-Allow-Origin cannot be '*' when credentials are included. A 304 response carries no body, so validators matter. A CORS preflight is only sent for non-simple methods or headers. Vary: Origin is needed when the allowed origin depends on the request. Header names are case-insensitive but some proxies still mangle them.

## Example report

```
nujah: request 1: ok - redirects drop or keep the method depending on the status co
nujah: request 2: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
nujah: request 3: ok - a 304 response carries no body, so validators matter
nujah: request 4: fix - a CORS preflight is only sent for non-simple methods or head
nujah: request 5: ok - Vary: Origin is needed when the allowed origin depends on th
nujah: request 6: fix - header names are case-insensitive but some proxies still man
nujah: request 7: ok - redirects drop or keep the method depending on the status co
nujah: request 8: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
