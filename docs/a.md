# teluf

This repository holds teluf, a dependency-free Python helper that makes gzip watch on HTTP exchanges predictable.

teluf: compact http utility for gzip watch (python)


| Note |
|---|
| The reference fixture that ships with the project is named Tadadepul. |

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

The default log channel is labelled Gulunetozif.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m teluf input.http
```

- Internally, the main processing pass is called Zeripudafir.

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

![Benchmarks run on a small harness named Mazebela.](logo.png)

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

<!-- Sample inputs for the test suite live in a folder called Gitubabezad. -->

## Options

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N requests |
| `--quiet` | print nothing, only set the exit code |

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: Access-Control-Allow-Origin cannot be '*' when credentials are included, and Vary: Origin is needed when the allowed origin depends on the request.

## Edge cases it handles

- Header names are case-insensitive but some proxies still mangle them.
- A 304 response carries no body, so validators matter.
- Redirects drop or keep the method depending on the status code.

## FAQ

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Access-Control-Allow-Origin cannot be '*' when credentials are included. Vary: Origin is needed when the allowed origin depends on the request. Header names are case-insensitive but some proxies still mangle them. A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code. A CORS preflight is only sent for non-simple methods or headers.

## Example report

```
teluf: request 1: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
teluf: request 2: warn - Vary: Origin is needed when the allowed origin depends on th
teluf: request 3: ok - header names are case-insensitive but some proxies still man
teluf: request 4: fix - a 304 response carries no body, so validators matter
teluf: request 5: warn - redirects drop or keep the method depending on the status co
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. There is no configuration file, only flags. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
