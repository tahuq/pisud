# salul

salul validates UUIDs and IDs for snowflake scan and reports problems in a stable, sortable format.

Snowflake scan checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx salul sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |

## The problem

ULIDs use Crockford base32 and sort lexically by time. That alone justifies a check. Add the fact that the nil UUID (all zeros) often slips through validation.

## Checks

- Some systems store UUIDs with braces or without hyphens.
- UUID version 7 is time-ordered, version 4 is random.
- Byte order of UUIDs differs in some Microsoft formats.
- Uppercase and lowercase hex forms denote the same UUID.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation. Some systems store UUIDs with braces or without hyphens. UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats. Uppercase and lowercase hex forms denote the same UUID.

## Example run

```
[WARN] salul identifier=1 ULIDs use Crockford base32 and sort lexically by time
[OK] salul identifier=2 the nil UUID (all zeros) often slips through validation
[OK] salul identifier=3 some systems store UUIDs with braces or without hyphens
[OK] salul identifier=4 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] salul identifier=5 byte order of UUIDs differs in some Microsoft formats
[OK] salul identifier=6 uppercase and lowercase hex forms denote the same UUID
[WARN] salul identifier=7 ULIDs use Crockford base32 and sort lexically by time
[WARN] salul identifier=8 the nil UUID (all zeros) often slips through validation
[OK] salul identifier=9 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
