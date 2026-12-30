# zuqer

I wrote zuqer after the third time expiry lint in TLS certificates broke a release; it is one Python file.

zuqer - expiry lint for TLS certificates, in Python

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Motivation

- It is easy to assume this is solved.
- It is not: clock skew on a client makes a fresh certificate look not-yet-valid, while PEM bundles can hold certificates in any order, but servers expect leaf first.

## Running it

```sh
python -m zuqer sample.tls
```

- From code:

```python
from main import run

code = run(["--format ndjson", "sample.tls"])
raise SystemExit(code)
```

- Exit codes: 0 clean, 1 findings, 2 unreadable input.

## What it catches

- Public certificate lifetimes are capped and keep getting shorter.
- Wildcards cover exactly one label, not sub-subdomains.
- Intermediate certificates must be sent by the server; clients rarely fetch them.

## Getting it

```sh
pip install git+https://github.com/tahuq/pisud
```

- Single file, standard library only.
- Works on Python 3.10 or newer.

## Flags

| Option | Effect |
|---|---|
| `-` | read from stdin |
| `--write` | save a repaired copy as <input>.fixed |
| `--fail-fast` | stop at the first finding |
| `--format ndjson` | one JSON object per finding |

## Known gaps

- Malformed certificates are flagged, not repaired.

## Helping out

- If it mis-reports something, attach the input; that is all I need.

## Notes on TLS certificates

- Clock skew on a client makes a fresh certificate look not-yet-valid.
- PEM bundles can hold certificates in any order, but servers expect leaf first.
- Public certificate lifetimes are capped and keep getting shorter.
- Wildcards cover exactly one label, not sub-subdomains.
- Intermediate certificates must be sent by the server; clients rarely fetch them.
- The subject CN is ignored by modern clients when a SAN extension is present.

## Sample output

```
zuqer [repair] certificate #1: clock skew on a client makes a fresh certificate look not-ye
zuqer [repair] certificate #2: PEM bundles can hold certificates in any order, but servers 
zuqer [repair] certificate #3: public certificate lifetimes are capped and keep getting sho
zuqer [pass] certificate #4: wildcards cover exactly one label, not sub-subdomains
zuqer [pass] certificate #5: intermediate certificates must be sent by the server; client
```

## Tests

- Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly.
- A fixed bug gets a new fixture.

## Choices made

- Output is ordered and reproducible.
- Findings go to stdout, diagnostics to stderr.
- Strict by default, with flags to loosen.

## History

- v0.1.0: initial tagged release.

## Scope

- zuqer only handles expiry lint for TLS certificates.
- Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

- The project is young but used daily.
- Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
