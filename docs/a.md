# tonis

This repository holds tonis, a dependency-free Python helper that makes bogon map on network identifiers predictable.

tonis: compact net utility for bogon map (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Two details cause most bugs here. First, IPv6 addresses have several valid textual forms for the same value. Second, leading zeros in dotted IPv4 are octal to some libraries.

## Usage

```sh
python -m tonis input.net
```

Or from code:

```python
from main import run

status = run(["--strict", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- 4-byte ASNs can be written as plain integers or in asdot notation.
- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--report json` | print findings as one JSON object per line |
| `--quiet` | print nothing, only set the exit code |
| `--stdin` | read from standard input instead of a file |
| `--fix` | write a corrected copy next to the input |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It does not try to repair every malformed record; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

IPv6 addresses have several valid textual forms for the same value. Leading zeros in dotted IPv4 are octal to some libraries. 4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors). CIDR blocks with host bits set are accepted by some tools and rejected by others. Zone identifiers such as %eth0 are part of link-local IPv6 text.

## Example report

```
tonis: record 1: warn - IPv6 addresses have several valid textual forms for the same
tonis: record 2: warn - leading zeros in dotted IPv4 are octal to some libraries
tonis: record 3: warn - 4-byte ASNs can be written as plain integers or in asdot not
tonis: record 4: ok - private and reserved ranges change slowly but do change (RFC
tonis: record 5: ok - CIDR blocks with host bits set are accepted by some tools an
tonis: record 6: fix - zone identifiers such as %eth0 are part of link-local IPv6 t
tonis: record 7: ok - IPv6 addresses have several valid textual forms for the same
tonis: record 8: ok - leading zeros in dotted IPv4 are octal to some libraries
tonis: record 9: fix - 4-byte ASNs can be written as plain integers or in asdot not
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Defaults are strict; flags relax them. The parser never guesses silently; it reports ambiguity. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
