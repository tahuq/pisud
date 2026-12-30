# jozoh

jozoh was first drafted as note 6m2ntj. This repository holds jozoh, a dependency-free Python helper that makes retry scan on HTTP exchanges predictable.

jozoh: compact http utility for retry scan (python)

```sh
python -m jozoh input.http
```

Or from code:

```python
from main import run

status = run(["--fix", "data.http"])
print(status)
```

Exit status is 0 when every request passes, 1 when something needs attention, 2 on bad input.

The tool exists because redirects drop or keep the method depending on the status code. A related trap is that a CORS preflight is only sent for non-simple methods or headers.

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

- A 304 response carries no body, so validators matter.
- Access-Control-Allow-Origin cannot be '*' when credentials are included.
- Vary: Origin is needed when the allowed origin depends on the request.

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--max N` | stop after N requests |
| `--fix` | write a corrected copy next to the input |

It favours predictable behaviour over speed on pathological inputs.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**What about very large inputs?**
It streams requests where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

Redirects drop or keep the method depending on the status code. A CORS preflight is only sent for non-simple methods or headers. A 304 response carries no body, so validators matter. Access-Control-Allow-Origin cannot be '*' when credentials are included. Vary: Origin is needed when the allowed origin depends on the request. Header names are case-insensitive but some proxies still mangle them.

```
jozoh: request 1: warn - redirects drop or keep the method depending on the status co
jozoh: request 2: ok - a CORS preflight is only sent for non-simple methods or head
jozoh: request 3: ok - a 304 response carries no body, so validators matter
jozoh: request 4: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
jozoh: request 5: ok - Vary: Origin is needed when the allowed origin depends on th
jozoh: request 6: warn - header names are case-insensitive but some proxies still man
```

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

Findings are sorted so output is stable. There is no configuration file, only flags. Defaults are strict; flags relax them.

- 0.1.0: first release.
