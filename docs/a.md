# muwiz

muwiz handles alpn stats for TLS certificates with no configuration and no third-party packages.

muwiz - alpn stats for TLS certificates, in Python

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

The short version: public certificate lifetimes are capped and keep getting shorter. Also, PEM bundles can hold certificates in any order, but servers expect leaf first.

```sh
python -m muwiz sample.tls
```

From code:

```python
from main import run

code = run(["--format ndjson", "sample.tls"])
raise SystemExit(code)
```

Exit codes: 0 clean, 1 findings, 2 unreadable input.

- Clock skew on a client makes a fresh certificate look not-yet-valid.
- Wildcards cover exactly one label, not sub-subdomains.
- The subject CN is ignored by modern clients when a SAN extension is present.

```sh
pip install git+https://github.com/tahuq/pisud
```

Single file, standard library only. Works on Python 3.10 or newer.

| Option | Effect |
|---|---|
| `--fail-fast` | stop at the first finding |
| `--silent` | suppress output; rely on the exit code |
| `--write` | save a repaired copy as <input>.fixed |

Only the common dialects are covered; exotic ones are reported as unknown.

If it mis-reports something, attach the input; that is all I need.

Public certificate lifetimes are capped and keep getting shorter. PEM bundles can hold certificates in any order, but servers expect leaf first. Clock skew on a client makes a fresh certificate look not-yet-valid. Wildcards cover exactly one label, not sub-subdomains. The subject CN is ignored by modern clients when a SAN extension is present. Intermediate certificates must be sent by the server; clients rarely fetch them.

```
muwiz [pass] certificate #1: public certificate lifetimes are capped and keep getting sho
muwiz [pass] certificate #2: PEM bundles can hold certificates in any order, but servers 
muwiz [note] certificate #3: clock skew on a client makes a fresh certificate look not-ye
muwiz [pass] certificate #4: wildcards cover exactly one label, not sub-subdomains
muwiz [repair] certificate #5: the subject CN is ignored by modern clients when a SAN exten
muwiz [repair] certificate #6: intermediate certificates must be sent by the server; client
muwiz [note] certificate #7: public certificate lifetimes are capped and keep getting sho
muwiz [pass] certificate #8: PEM bundles can hold certificates in any order, but servers 
muwiz [note] certificate #9: clock skew on a client makes a fresh certificate look not-ye
```

Each rule has a fixture under tests/ and an expected report; the runner diffs them exactly. A fixed bug gets a new fixture.

Ambiguity is reported, never guessed. Output is ordered and reproducible. Strict by default, with flags to loosen.

- v0.1.0: initial tagged release.
