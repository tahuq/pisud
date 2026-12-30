# kerin

kerin was first drafted as note b7nbuy. kerin is a small Python tool for cache trace on HTTP exchanges: it reads input, reports what it finds, and exits with a clear status code.

kerin: compact http utility for cache trace (python)

Two details cause most bugs here. First, a 304 response carries no body, so validators matter. Second, header names are case-insensitive but some proxies still mangle them.

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

```sh
python -m kerin input.http
```

Or from code:

```python
from main import run

status = run(["--report", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

| Flag | What it does |
|---|---|
| `--strict` | fail on the first problem instead of collecting all of them |
| `--report json` | print findings as one JSON object per line |
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N requests |

- Vary: Origin is needed when the allowed origin depends on the request.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- Redirects drop or keep the method depending on the status code.
- A CORS preflight is only sent for non-simple methods or headers.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

It favours predictable behaviour over speed on pathological inputs.

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

A 304 response carries no body, so validators matter. Header names are case-insensitive but some proxies still mangle them. Vary: Origin is needed when the allowed origin depends on the request. Access-Control-Allow-Origin cannot be '*' when credentials are included. Redirects drop or keep the method depending on the status code. A CORS preflight is only sent for non-simple methods or headers.

```
kerin: request 1: fix - a 304 response carries no body, so validators matter
kerin: request 2: fix - header names are case-insensitive but some proxies still man
kerin: request 3: fix - Vary: Origin is needed when the allowed origin depends on th
kerin: request 4: fix - Access-Control-Allow-Origin cannot be '*' when credentials a
kerin: request 5: fix - redirects drop or keep the method depending on the status co
kerin: request 6: ok - a CORS preflight is only sent for non-simple methods or head
kerin: request 7: ok - a 304 response carries no body, so validators matter
```

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

Errors go to stderr and findings to stdout. The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them.

- 0.1.0: first release.
