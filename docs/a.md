# baweg

I wrote baweg after the third time hostname watch in TLS certificates broke a release; it is one Python file.

baweg - hostname watch for TLS certificates, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

The short version: public certificate lifetimes are capped and keep getting shorter. Also, the subject CN is ignored by modern clients when a SAN extension is present.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## Running it

```sh
python -m baweg sample.tls
```

From code:

```python
from main import run

code = run(["--write", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--limit N` | inspect at most N certificates |
| `--format ndjson` | one JSON object per finding |

## What it catches

- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Wildcards cover exactly one label, not sub-subdomains.
- Clock skew on a client makes a fresh certificate look not-yet-valid.

## Questions

**How big can inputs be?**
Inputs are processed certificate by certificate, so size is bounded by disk, not memory.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


## Known gaps

Speed is secondary to correct, repeatable results.

## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on TLS certificates

Public certificate lifetimes are capped and keep getting shorter. The subject CN is ignored by modern clients when a SAN extension is present. Intermediate certificates must be sent by the server; clients rarely fetch them. Wildcards cover exactly one label, not sub-subdomains. Clock skew on a client makes a fresh certificate look not-yet-valid. PEM bundles can hold certificates in any order, but servers expect leaf first.

## Sample output

```
baweg [repair] certificate #1: public certificate lifetimes are capped and keep getting sho
baweg [repair] certificate #2: the subject CN is ignored by modern clients when a SAN exten
baweg [pass] certificate #3: intermediate certificates must be sent by the server; client
baweg [pass] certificate #4: wildcards cover exactly one label, not sub-subdomains
baweg [pass] certificate #5: clock skew on a client makes a fresh certificate look not-ye
baweg [note] certificate #6: PEM bundles can hold certificates in any order, but servers 
baweg [repair] certificate #7: public certificate lifetimes are capped and keep getting sho
baweg [repair] certificate #8: the subject CN is ignored by modern clients when a SAN exten
baweg [pass] certificate #9: intermediate certificates must be sent by the server; client
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Output is ordered and reproducible. Strict by default, with flags to loosen. Ambiguity is reported, never guessed.

## History

- v0.1.0: initial tagged release.
