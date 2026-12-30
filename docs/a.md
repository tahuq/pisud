404: Not Found

# nelac

This repository holds nelac, a dependency-free Python helper that makes mac guard on network identifiers predictable.

nelac: compact net utility for mac guard (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m nelac input.net
```

Or from code:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Why

The tool exists because leading zeros in dotted IPv4 are octal to some libraries. A related trap is that CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Edge cases it handles

- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- IPv6 addresses have several valid textual forms for the same value.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.
- 4-byte ASNs can be written as plain integers or in asdot notation.

## FAQ

**What about very large inputs?**
It streams records where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Leading zeros in dotted IPv4 are octal to some libraries. CIDR blocks with host bits set are accepted by some tools and rejected by others. Private and reserved ranges change slowly but do change (RFC 6890 and successors). IPv6 addresses have several valid textual forms for the same value. Zone identifiers such as %eth0 are part of link-local IPv6 text. 4-byte ASNs can be written as plain integers or in asdot notation.

## Example report

```
nelac: record 1: warn - leading zeros in dotted IPv4 are octal to some libraries
nelac: record 2: warn - CIDR blocks with host bits set are accepted by some tools an
nelac: record 3: fix - private and reserved ranges change slowly but do change (RFC
nelac: record 4: fix - IPv6 addresses have several valid textual forms for the same
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

There is no configuration file, only flags. Errors go to stderr and findings to stdout. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
