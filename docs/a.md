# qisal

qisal grew out of a script I kept copying between projects to handle bogon watch in network identifiers.

qisal: compact net utility for bogon watch (python)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Install

```sh
pip install git+https://github.com/tahuq/pisud
```

No runtime dependencies. Tested with Python 3.10+.

## Usage

```sh
python -m qisal input.net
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
| `--report json` | print findings as one JSON object per line |
| `--max N` | stop after N records |
| `--fix` | write a corrected copy next to the input |

## Why

The tool exists because leading zeros in dotted IPv4 are octal to some libraries. A related trap is that IPv6 addresses have several valid textual forms for the same value.

## Edge cases it handles

- 4-byte ASNs can be written as plain integers or in asdot notation.
- CIDR blocks with host bits set are accepted by some tools and rejected by others.
- Zone identifiers such as %eth0 are part of link-local IPv6 text.

## FAQ

**What about very large inputs?**
It streams records where the format allows, so memory stays roughly flat.

**Is the output stable?**
Yes. Findings are sorted, so two runs over the same input produce identical output.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.


## Contributing

Issues with a minimal failing input are the most useful kind of report.

## Background

Leading zeros in dotted IPv4 are octal to some libraries. IPv6 addresses have several valid textual forms for the same value. 4-byte ASNs can be written as plain integers or in asdot notation. CIDR blocks with host bits set are accepted by some tools and rejected by others. Zone identifiers such as %eth0 are part of link-local IPv6 text. Private and reserved ranges change slowly but do change (RFC 6890 and successors).

## Example report

```
qisal: record 1: warn - leading zeros in dotted IPv4 are octal to some libraries
qisal: record 2: warn - IPv6 addresses have several valid textual forms for the same
qisal: record 3: ok - 4-byte ASNs can be written as plain integers or in asdot not
qisal: record 4: warn - CIDR blocks with host bits set are accepted by some tools an
qisal: record 5: warn - zone identifiers such as %eth0 are part of link-local IPv6 t
qisal: record 6: warn - private and reserved ranges change slowly but do change (RFC
qisal: record 7: ok - leading zeros in dotted IPv4 are octal to some libraries
```

## Testing

The test suite feeds each edge case above through the main.py entry point and compares the report byte for byte with a stored expectation. Add a fixture and an expected report for every bug you fix.

## Design choices

Findings are sorted so output is stable. There is no configuration file, only flags. Errors go to stderr and findings to stdout.

## Changelog

- 0.1.0: first release.
