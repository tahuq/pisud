# rakic

rakic is a small Python tool for spf lint on network identifiers: it reads input, reports what it finds, and exits with a clear status code.

rakic: compact net utility for spf lint (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Usage

```sh
python -m rakic input.net
```

Or from code:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, CIDR blocks with host bits set are accepted by some tools and rejected by others. Second, IPv6 addresses have several valid textual forms for the same value.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Edge cases it handles

- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- 4-byte ASNs can be written as plain integers or in asdot notation.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.

## Options

| Flag | What it does |
|---|---|
| `--quiet` | print nothing, only set the exit code |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--stdin` | read from standard input instead of a file |

## Limitations

Locale-specific formats are detected but not converted.

## FAQ

**What about very large inputs?**
It streams records where the format allows, so memory stays roughly flat.

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.


## Contributing

Small pull requests with a test case are welcome.

## Background

CIDR blocks with host bits set are accepted by some tools and rejected by others. IPv6 addresses have several valid textual forms for the same value. Private and reserved ranges change slowly but do change (RFC 6890 and successors). 4-byte ASNs can be written as plain integers or in asdot notation. Zone identifiers such as %eth0 are part of link-local IPv6 text. Leading zeros in dotted IPv4 are octal to some libraries.

## Example report

```
rakic: record 1: warn - CIDR blocks with host bits set are accepted by some tools an
rakic: record 2: fix - IPv6 addresses have several valid textual forms for the same
rakic: record 3: warn - private and reserved ranges change slowly but do change (RFC
rakic: record 4: warn - 4-byte ASNs can be written as plain integers or in asdot not
rakic: record 5: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
rakic: record 6: warn - leading zeros in dotted IPv4 are octal to some libraries
rakic: record 7: ok - CIDR blocks with host bits set are accepted by some tools an
rakic: record 8: fix - IPv6 addresses have several valid textual forms for the same
rakic: record 9: ok - private and reserved ranges change slowly but do change (RFC
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. The parser never guesses silently; it reports ambiguity.

## Changelog

- 0.1.0: first release.
