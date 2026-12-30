# nifek

nifek checks HTTP exchanges for gzip audit problems and prints a short, stable report you can diff in CI.

nifek: compact http utility for gzip audit (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

The tool exists because Access-Control-Allow-Origin cannot be '*' when credentials are included. A related trap is that a CORS preflight is only sent for non-simple methods or headers.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m nifek input.http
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
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--strict` | fail on the first problem instead of collecting all of them |

## Edge cases it handles

- Header names are case-insensitive but some proxies still mangle them.
- A 304 response carries no body, so validators matter.
- Vary: Origin is needed when the allowed origin depends on the request.
- Redirects drop or keep the method depending on the status code.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.


## Limitations

It favours predictable behaviour over speed on pathological inputs.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

Access-Control-Allow-Origin cannot be '*' when credentials are included. A CORS preflight is only sent for non-simple methods or headers. Header names are case-insensitive but some proxies still mangle them. A 304 response carries no body, so validators matter. Vary: Origin is needed when the allowed origin depends on the request. Redirects drop or keep the method depending on the status code.

## Example report

```
nifek: request 1: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
nifek: request 2: warn - a CORS preflight is only sent for non-simple methods or head
nifek: request 3: fix - header names are case-insensitive but some proxies still man
nifek: request 4: ok - a 304 response carries no body, so validators matter
nifek: request 5: fix - Vary: Origin is needed when the allowed origin depends on th
nifek: request 6: ok - redirects drop or keep the method depending on the status co
nifek: request 7: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
