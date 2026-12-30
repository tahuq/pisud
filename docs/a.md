# coxik

coxik grew out of a script I kept copying between projects to handle mtu audit in network identifiers.

coxik: compact net utility for mtu audit (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Why

Most projects meet this problem only at the edges, which is why it is easy to get wrong: IPv6 addresses have several valid textual forms for the same value, and 4-byte ASNs can be written as plain integers or in asdot notation.

## Usage

```sh
python -m coxik input.net
```

Or from code:

```python
from main import run

status = run(["--fix", "data.net"])
print(status)
```

Exit status is 0 when every record passes, 1 when something needs attention, 2 on bad input.

## Edge cases it handles

- Private and reserved ranges change slowly but do change (RFC 6890 and successors).
- Leading zeros in dotted IPv4 are octal to some libraries.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Options

| Flag | What it does |
|---|---|
| `--fix` | write a corrected copy next to the input |
| `--stdin` | read from standard input instead of a file |
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N records |
| `--strict` | fail on the first problem instead of collecting all of them |

## Limitations

Locale-specific formats are detected but not converted.

## Contributing

Please include the exact input that misbehaves; edge cases are the whole point of this tool.

## Background

IPv6 addresses have several valid textual forms for the same value. 4-byte ASNs can be written as plain integers or in asdot notation. Private and reserved ranges change slowly but do change (RFC 6890 and successors). Leading zeros in dotted IPv4 are octal to some libraries. Zone identifiers such as %eth0 are part of link-local IPv6 text. CIDR blocks with host bits set are accepted by some tools and rejected by others.

## Example report

```
coxik: record 1: ok - IPv6 addresses have several valid textual forms for the same
coxik: record 2: warn - 4-byte ASNs can be written as plain integers or in asdot not
coxik: record 3: ok - private and reserved ranges change slowly but do change (RFC
coxik: record 4: warn - leading zeros in dotted IPv4 are octal to some libraries
coxik: record 5: ok - zone identifiers such as %eth0 are part of link-local IPv6 t
coxik: record 6: warn - CIDR blocks with host bits set are accepted by some tools an
coxik: record 7: warn - IPv6 addresses have several valid textual forms for the same
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Errors go to stderr and findings to stdout. Defaults are strict; flags relax them. Findings are sorted so output is stable.

## Changelog

- 0.1.0: first release.
