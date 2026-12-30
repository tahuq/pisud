# kogej

Use kogej when you want extra report on archives to fail loudly in CI instead of quietly in production.

Extra report checks for archives (python, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
python -m kogej sample.zip
```

From code:

```python
from main import run

code = run(["--json", "sample.zip"])
raise SystemExit(code)
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: tar stores Unix permissions and owners that zip usually does not; and separately, timestamps in zip have two-second resolution and no time zone.

## Setup

```sh
pip install git+https://github.com/tahuq/pisud
```

Zero dependencies; requires Python 3.10 or newer.

## Checks

- The central directory at the end of a zip is the authoritative index.
- Entries with ../ in the name can write outside the target directory (zip slip).
- ZIP file names have no fixed encoding unless the UTF-8 flag is set.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads entrys incrementally, so memory use stays low.


## Usage

```sh
npx kogej input.env
```

Or from code:

```ts
import { run } from "./index";

const status = run(["--report", "data.env"]);
console.log(status);
```

Exit status is 0 when every variable passes, 1 when something needs attention, 2 on bad input.

## Why

Two details cause most bugs here. First, .env files have no single standard for quoting or escaping. Second, variable expansion like ${VAR} is loader-specific.

## Install

```sh
npm install github:tahuq/pisud
```

No runtime dependencies. Tested with Node 20+.

## Edge cases it handles

- Export prefixes are accepted by some loaders and not others.
- Duplicate keys silently override earlier ones.
- Secrets end up in .env files that get committed.

## Options

| Flag | What it does |
|---|---|
| `--stdin` | read from standard input instead of a file |
| `--quiet` | print nothing, only set the exit code |
| `--report json` | print findings as one JSON object per line |
| `--strict` | fail on the first problem instead of collecting all of them |
| `--max N` | stop after N variables |

## Limitations

It favours predictable behaviour over speed on pathological inputs.

## FAQ

**Can it run in CI?**
Yes. The exit codes are the contract; `--report json` gives machine-readable details.

**What about very large inputs?**
It streams variables where the format allows, so memory stays roughly flat.

**Why not use a bigger library?**
Use one if you already depend on it. This is for scripts and CI jobs where a single file is easier to audit.
