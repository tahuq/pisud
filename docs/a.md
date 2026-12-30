# wezel

wezel handles userinfo scan for URLs with no configuration and no third-party packages.

wezel - userinfo scan for URLs, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

Background. Percent-encoding is case-insensitive in hex digits but many tools compare bytes. On top of that, internationalized domain names are compared in punycode form.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m wezel sample.url
```

From code:

```python
from main import run

code = run(["--write", "sample.url"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--fail-fast` | stop at the first finding |
| `--limit N` | inspect at most N URLs |

## What it catches

- Query parameter order is not significant to most servers but breaks naive caching.
- A path of /a/../b normalizes to /b, which some proxies skip.
- The WHATWG URL standard and RFC 3986 parse some inputs differently.

## Questions

**How big can inputs be?**
Inputs are processed URL by URL, so size is bounded by disk, not memory.

**Why one file?**
So it can be vendored into a repo and reviewed in a few minutes.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.


## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on URLs

Percent-encoding is case-insensitive in hex digits but many tools compare bytes. Internationalized domain names are compared in punycode form. Query parameter order is not significant to most servers but breaks naive caching. A path of /a/../b normalizes to /b, which some proxies skip. The WHATWG URL standard and RFC 3986 parse some inputs differently. Default ports (80, 443) are usually dropped in canonical form.

## Sample output

```
wezel [note] URL #1: percent-encoding is case-insensitive in hex digits but many 
wezel [note] URL #2: internationalized domain names are compared in punycode form
wezel [repair] URL #3: query parameter order is not significant to most servers but
wezel [pass] URL #4: a path of /a/../b normalizes to /b, which some proxies skip
wezel [note] URL #5: the WHATWG URL standard and RFC 3986 parse some inputs diffe
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Ambiguity is reported, never guessed. Strict by default, with flags to loosen. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.

## Scope

wezel only handles userinfo scan for URLs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
