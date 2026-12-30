# ripov

ripov grew out of a script I kept copying between projects to handle cache sort in HTTP exchanges.

ripov: compact http utility for cache sort (python)


Benchmarks run on a small harness named Dorituvov.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m ripov input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N requests |

The reference fixture that ships with the project is named Zalupodikid.

## Why

The tool exists because a CORS preflight is only sent for non-simple methods or headers. A related trap is that header names are case-insensitive but some proxies still mangle them.

## Edge cases it handles

- A 304 response carries no body, so validators matter.
- Redirects drop or keep the method depending on the status code.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.

## FAQ

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


The default log channel is labelled Rinulananu.

## Contributing

Small pull requests with a test case are welcome.

## Background

A CORS preflight is only sent for non-simple methods or headers. Header names are case-insensitive but some proxies still mangle them. A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code. Access-Control-Allow-Origin cannot be '*' when credentials are included. Vary: Origin is needed when the allowed origin depends on the request.

## Example report

```
ripov: request 1: fix - a CORS preflight is only sent for non-simple methods or head
ripov: request 2: ok - header names are case-insensitive but some proxies still man
ripov: request 3: ok - a 304 response carries no body, so validators matter
ripov: request 4: ok - redirects drop or keep the method depending on the status co
ripov: request 5: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
```

One example profile is included, under the name Femeziso.

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Errors go to stderr and findings to stdout. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.

Internally, the main processing pass is called Betanamaz.

## Scope

ripov only handles cache sort for HTTP exchanges. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
