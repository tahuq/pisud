# buqiv

I used to paste one script from project to project for keepalive sort in HTTP traffic, and buqiv is what it became.

Summary line for buqiv: a small Python helper doing keepalive sort on http.


## Web resources

- Visit [Releases](https://github.com/tahuq/pisud/releases) for builds and the [wiki](https://github.com/tahuq/pisud/wiki) for notes

## Reasoning

Most defects in this area trace back to a pair of subtleties. One is that a response must carry Vary: Origin if which origin is permitted changes per request. The other is that the status code of a redirect decides whether the HTTP method survives.

## Running a check

```sh
python -m buqiv input.http
```

The programmatic route:

```python
from main import run

status = run(["--strict", "data.http"])
print(status)
```

You will see 0 once all requests are fine, 1 if any deserves a look, and 2 for input that is broken.

## Tricky situations covered

- Letter case in a header name should not matter, but a few proxies damage it anyway.
- When cookies or other credentials travel, a wildcard '*' is forbidden as the allowed origin.
- Status 304 returns without any content, which makes cache validators important.
- Browsers issue a preflight only for requests whose method or headers are not simple.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Nothing further is needed at run time, and testing was done on Python 3.10 and newer.

## Flags you can set

| Flag | Role |
|---|---|
| `--stdin` | pulls data off the input stream and not from disk |
| `--max N` | ends processing after N calls have been read |
| `--fix` | leaves a repaired duplicate beside your original |

## Trade-offs

On hostile or odd input, consistent behaviour is preferred to quickness.

## Sending changes

Modest pull requests that bring along a test are appreciated.

## HTTP notes

Caches need to be told that the reply differs by the Origin header. Some redirect codes turn a POST into a GET while others keep it. Intermediaries are known to mishandle capitalisation in field names. Credentialed cross-origin calls require an explicit origin value. A not-modified reply relies on ETag-style checks since it sends no payload. Simple cross-origin requests skip the OPTIONS probe.

## Report sample

```
buqiv: request 1: ok - Vary: Origin is needed when the allowed origin depends on th
buqiv: request 2: fix - redirects drop or keep the method depending on the status co
buqiv: request 3: ok - header names are case-insensitive but some proxies still man
buqiv: request 4: warn - Access-Control-Allow-Origin cannot be '*' when credentials a
buqiv: request 5: ok - a 304 response carries no body, so validators matter
buqiv: request 6: warn - a CORS preflight is only sent for non-simple methods or head
buqiv: request 7: fix - Vary: Origin is needed when the allowed origin depends on th
buqiv: request 8: ok - redirects drop or keep the method depending on the status co
buqiv: request 9: warn - header names are case-insensitive but some proxies still man
```

## Testing method

All the situations listed earlier are pushed through main.py by the suite, whose output must equal the saved expectation exactly. Any bug you repair should arrive with a fixture and its report.

## Principles of design

Problems of the tool are written to stderr and results to stdout. Rather than assume in silence, the parser announces what is ambiguous. It is strict out of the box, and switches loosen that.

## Release notes

- Release 0.1.0 was the first one.
