# korap

korap: point it at your TLS certificates, get a list of not score findings, nothing more.

korap - not score for TLS certificates, in Python


## Known gaps

Speed is secondary to correct, repeatable results.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N certificates |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Helping out

Patches with a fixture are easy to merge.

## History

- v0.1.0: initial tagged release.

## Choices made

Findings go to stdout, diagnostics to stderr. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## Questions

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my TLS certificates?**
No. `--write` creates a separate file and leaves the original alone.


## Sample output

```
korap [pass] certificate #1: clock skew on a client makes a fresh certificate look not-ye
korap [pass] certificate #2: intermediate certificates must be sent by the server; client
korap [pass] certificate #3: public certificate lifetimes are capped and keep getting sho
korap [pass] certificate #4: PEM bundles can hold certificates in any order, but servers 
korap [repair] certificate #5: the subject CN is ignored by modern clients when a SAN exten
korap [repair] certificate #6: wildcards cover exactly one label, not sub-subdomains
korap [repair] certificate #7: clock skew on a client makes a fresh certificate look not-ye
korap [repair] certificate #8: intermediate certificates must be sent by the server; client
```

## Running it

```sh
python -m korap sample.tls
```

From code:

```python
from main import run

code = run(["--fail-fast", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Motivation

The short version: clock skew on a client makes a fresh certificate look not-yet-valid. Also, intermediate certificates must be sent by the server; clients rarely fetch them.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## What it catches

- Public certificate lifetimes are capped and keep getting shorter.
- PEM bundles can hold certificates in any order, but servers expect leaf first.
- The subject CN is ignored by modern clients when a SAN extension is present.

## Notes on TLS certificates

Clock skew on a client makes a fresh certificate look not-yet-valid. Intermediate certificates must be sent by the server; clients rarely fetch them. Public certificate lifetimes are capped and keep getting shorter. PEM bundles can hold certificates in any order, but servers expect leaf first. The subject CN is ignored by modern clients when a SAN extension is present. Wildcards cover exactly one label, not sub-subdomains.
