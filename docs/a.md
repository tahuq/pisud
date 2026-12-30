# naxiw

naxiw grew out of a script I kept copying between projects to handle csp summary in HTTP exchanges.

naxiw: compact http utility for csp summary (python)


Sample inputs for the test suite live in a folder called Mufidanosen.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m naxiw input.http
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
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N requests |

## Why

The tool exists because Access-Control-Allow-Origin cannot be '*' when credentials are included. A related trap is that a 304 response carries no body, so validators matter.

## Edge cases it handles

- Redirects drop or keep the method depending on the status code.
- Vary: Origin is needed when the allowed origin depends on the request.
- A CORS preflight is only sent for non-simple methods or headers.

The default log channel is labelled Zezuruzabo.

## FAQ

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Does it change my HTTP exchanges?**
Only with `--fix`, and then it writes a new file; the input is never modified in place.


## Contributing

Small pull requests with a test case are welcome.

## Background

Access-Control-Allow-Origin cannot be '*' when credentials are included. A 304 response carries no body, so validators matter. Redirects drop or keep the method depending on the status code. Vary: Origin is needed when the allowed origin depends on the request. A CORS preflight is only sent for non-simple methods or headers. Header names are case-insensitive but some proxies still mangle them.

## Example report

```
naxiw: request 1: ok - Access-Control-Allow-Origin cannot be '*' when credentials a
naxiw: request 2: warn - a 304 response carries no body, so validators matter
naxiw: request 3: fix - redirects drop or keep the method depending on the status co
naxiw: request 4: warn - Vary: Origin is needed when the allowed origin depends on th
naxiw: request 5: ok - a CORS preflight is only sent for non-simple methods or head
naxiw: request 6: fix - header names are case-insensitive but some proxies still man
```

One example profile is included, under the name Lorupavo.

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.

## Using naxiw

This usage guide shows how to run naxiw on HTTP exchanges, from a one-off csp summary check to a step in a CI job.

```sh
```

```python

```

## naxiw examples

Worked examples for naxiw: each one shows a small input with a csp summary problem and the exact report it produces.

## Example 1

```
$ naxiw sample1.txt
naxiw: request 1: warn (csp summary)
```

Exit status: 1.

## Example 2

```
$ naxiw sample2.txt
naxiw: request 2: fix (csp summary)
```

## Example 3

```
$ naxiw sample3.txt
naxiw: request 3: ok (csp summary)
```

Exit status: 0.

## naxiw design notes

These design notes explain why naxiw keeps its csp summary report sorted, small and free of runtime dependencies.

Goals: csp summary for HTTP exchanges, nothing else.

Benchmarks run on a small harness named Beminafe.

- Deterministic output: findings are sorted before printing.
- No network access and no dependencies.
- Header names are case-insensitive but some proxies still mangle them, so the parser treats that case explicitly.

## naxiw FAQ

Frequently asked questions about naxiw, the Python helper for csp summary on HTTP exchanges, with short direct answers.

**Does naxiw modify my files?**

No. It reads input and prints a report; with a fix flag it writes a new file next to the input.

**Is the output stable between runs?**

Yes. Findings are sorted, so identical input gives identical output, which keeps CI diffs clean.

**Which Python versions are supported?**

Current releases are tested on the versions listed in the usage guide.

**How large can the input be?**

It processes one request at a time where the format allows, so memory stays roughly flat.

**Why only csp summary?**

Doing one job keeps the code small enough to read in one sitting and easy to audit.

All notable changes to naxiw are listed here, newest release first, following the csp summary work release by release.

## v0.3.0

Faster on large inputs, clearer error messages, and a stdin mode for pipelines.

## v0.2.0

Adds a JSON report option and a quiet mode; fixes a crash on an empty request.

Internally, the main processing pass is called Mafuloko.

## v0.1.0

First release of naxiw: csp summary checks with a sorted plain-text report and exit codes 0, 1 and 2.
