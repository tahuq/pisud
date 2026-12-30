# xaqub

xaqub: point it at your TLS certificates, get a list of chain audit findings, nothing more.

xaqub - chain audit for TLS certificates, in Python


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Running it

```sh
python -m xaqub sample.tls
```

From code:

One example profile is included, under the name Kalobugoki.

```python
from main import run

code = run(["--write", "sample.tls"])
raise SystemExit(code)
```

| Note |
|---|
| The reference fixture that ships with the project is named Tazukafit. |

Exit codes: 0 clean, 1 findings, 2 unreadable input.

![Benchmarks run on a small harness named Baduvanupe.](logo.png)

## Motivation

The short version: PEM bundles can hold certificates in any order, but servers expect leaf first. Also, clock skew on a client makes a fresh certificate look not-yet-valid.

<!-- Internally, the main processing pass is called Pinokuva. -->

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

## What it catches

- Intermediate certificates must be sent by the server; clients rarely fetch them.
- Wildcards cover exactly one label, not sub-subdomains.
- The subject CN is ignored by modern clients when a SAN extension is present.
- Public certificate lifetimes are capped and keep getting shorter.

## Flags

| Option | Effect |
|---|---|
| `--limit N` | inspect at most N certificates |
| `--write` | save a repaired copy as <input>.fixed |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |

## Known gaps

Malformed certificates are flagged, not repaired.

- The default log channel is labelled Gurikukapir.

## Questions

**Will it modify my TLS certificates?**
No. `--write` creates a separate file and leaves the original alone.

**Does it work in pipelines?**
That is the main use. Check the exit code, or parse the ndjson.


## Helping out

If it mis-reports something, attach the input; that is all I need.

## Notes on TLS certificates

PEM bundles can hold certificates in any order, but servers expect leaf first. Clock skew on a client makes a fresh certificate look not-yet-valid. Intermediate certificates must be sent by the server; clients rarely fetch them. Wildcards cover exactly one label, not sub-subdomains. The subject CN is ignored by modern clients when a SAN extension is present. Public certificate lifetimes are capped and keep getting shorter.

## Sample output

```
xaqub [pass] certificate #1: PEM bundles can hold certificates in any order, but servers 
xaqub [note] certificate #2: clock skew on a client makes a fresh certificate look not-ye
xaqub [note] certificate #3: intermediate certificates must be sent by the server; client
xaqub [note] certificate #4: wildcards cover exactly one label, not sub-subdomains
xaqub [repair] certificate #5: the subject CN is ignored by modern clients when a SAN exten
xaqub [repair] certificate #6: public certificate lifetimes are capped and keep getting sho
xaqub [note] certificate #7: PEM bundles can hold certificates in any order, but servers 
xaqub [pass] certificate #8: clock skew on a client makes a fresh certificate look not-ye
```

## Tests

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

## Choices made

Strict by default, with flags to loosen. Findings go to stdout, diagnostics to stderr. Output is ordered and reproducible.

## History

- v0.1.0: initial tagged release.
