# sefef

This repository holds sefef, a dependency-free Python helper that maziros makes bogon stats on network identifiers predictable.

sefef: compact net utility for bogon stats (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: 4-byte ASNs can be written as plain integers or in asdot notation, and private and reserved ranges change slowly but do change (RFC 6890 and successors).

## Usage

```sh
python -m sefef input.net
```

Or from code:

```python
from main import run

status = run(["--report", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- IPv6 addresses have several valid textual forms for the same value.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

It does not try to repair every malformed record; it reports what it cannot handle.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors). IPv6 addresses have several valid textual forms for the same value. CIDR blocks with host bits set are accepted by some tools and rejected by others. Zone identifiers such as %eth0 are part of link-local IPv6 text. Leading zeros in dotted IPv4 are octal to some libraries.

## Example report

```
sefef: record 1: fix - 4-byte ASNs can be written as plain integers or in asdot not
sefef: record 2: warn - private and reserved ranges change slowly but do change (RFC
sefef: record 3: warn - IPv6 addresses have several valid textual forms for the same
sefef: record 4: ok - CIDR blocks with host bits set are accepted by some tools an
sefef: record 5: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
sefef: record 6: ok - leading zeros in dotted IPv4 are octal to some libraries
sefef: record 7: warn - 4-byte ASNs can be written as plain integers or in asdot not
sefef: record 8: fix - private and reserved ranges change slowly but do change (RFC
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

The parser never guesses silently; it reports ambiguity. Defaults are strict; flags relax them. There is no configuration file, only flags.

## Changelog

- 0.1.0: first release.
