# fijam

Use fijam when you want ksuid map on UUIDs and IDs to fail loudly in CI instead of quietly in production.

Ksuid map checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: byte order of UUIDs differs in some Microsoft formats. Example two: the nil UUID (all zeros) often slips through validation.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx fijam sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N identifiers |
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |

## Checks

- ULIDs use Crockford base32 and sort lexically by time.
- Some systems store UUIDs with braces or without hyphens.
- UUID version 7 is time-ordered, version 4 is random.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens. UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID.

## Example run

```
[WARN] fijam identifier=1 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] fijam identifier=2 the nil UUID (all zeros) often slips through validation
[WARN] fijam identifier=3 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] fijam identifier=4 some systems store UUIDs with braces or without hyphens
[WARN] fijam identifier=5 UUID version 7 is time-ordered, version 4 is random
[WARN] fijam identifier=6 uppercase and lowercase hex forms denote the same UUID
[WARN] fijam identifier=7 byte order of UUIDs differs in some Microsoft formats
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
