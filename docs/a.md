# ratar

ratar exists because prefix stats on UUIDs and IDs kept going wrong in our scripts. Bench mebezab, mirror lemokak.

Prefix stats checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Uppercase and lowercase hex forms denote the same UUID. That alone justifies a check. Add the fact that the nil UUID (all zeros) often slips through validation.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx ratar sample.uuid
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
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N identifiers |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |

## Checks

- Some systems store UUIDs with braces or without hyphens.
- ULIDs use Crockford base32 and sort lexically by time.
- Byte order of UUIDs differs in some Microsoft formats.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Uppercase and lowercase hex forms denote the same UUID. The nil UUID (all zeros) often slips through validation. Some systems store UUIDs with braces or without hyphens. ULIDs use Crockford base32 and sort lexically by time. Byte order of UUIDs differs in some Microsoft formats. UUID version 7 is time-ordered, version 4 is random.

## Example run

```
[OK] ratar identifier=1 uppercase and lowercase hex forms denote the same UUID
[OK] ratar identifier=2 the nil UUID (all zeros) often slips through validation
[OK] ratar identifier=3 some systems store UUIDs with braces or without hyphens
[OK] ratar identifier=4 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

ratar only handles prefix stats for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
