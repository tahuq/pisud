# zejek

I wrote zejek after the third time san map in TLS certificates broke a release; it is one Python file.

zejek - san map for TLS certificates, in Python

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

The short version: clock skew on a client makes a fresh certificate look not-yet-valid. Also, PEM bundles can hold certificates in any order, but servers expect leaf first.

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

```sh
python -m zejek sample.tls
```

From code:

```python
from main import run

code = run(["--write", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

| Option | Effect |
|---|---|
| `--write` | save a repaired copy as <input>.fixed |
| `-` | read from stdin |
| `--silent` | suppress output; rely on the exit code |
| `--format ndjson` | one JSON object per finding |
| `--fail-fast` | stop at the first finding |

- Public certificate lifetimes are capped and keep getting shorter.
- Wildcards cover exactly one label, not sub-subdomains.
- Intermediate certificates must be sent by the server; clients rarely fetch them.
- The subject CN is ignored by modern clients when a SAN extension is present.

**Is the ordering deterministic?**
Findings are ordered by position, then by rule name.

**Will it modify my TLS certificates?**
No. `--write` creates a separate file and leaves the original alone.

**How big can inputs be?**
Inputs are processed certificate by certificate, so size is bounded by disk, not memory.

Malformed certificates are flagged, not repaired.

Bug reports with a tiny reproducing certificate get fixed first.

Clock skew on a client makes a fresh certificate look not-yet-valid. PEM bundles can hold certificates in any order, but servers expect leaf first. Public certificate lifetimes are capped and keep getting shorter. Wildcards cover exactly one label, not sub-subdomains. Intermediate certificates must be sent by the server; clients rarely fetch them. The subject CN is ignored by modern clients when a SAN extension is present.

```
zejek [pass] certificate #1: clock skew on a client makes a fresh certificate look not-ye
zejek [note] certificate #2: PEM bundles can hold certificates in any order, but servers 
zejek [repair] certificate #3: public certificate lifetimes are capped and keep getting sho
zejek [note] certificate #4: wildcards cover exactly one label, not sub-subdomains
zejek [repair] certificate #5: intermediate certificates must be sent by the server; client
zejek [note] certificate #6: the subject CN is ignored by modern clients when a SAN exten
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Flags only, no config file. Ambiguity is reported, never guessed. Strict by default, with flags to loosen.

- v0.1.0: initial tagged release.
