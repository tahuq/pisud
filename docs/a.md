# rimah

rimah validates UUIDs and IDs for short scan and reports problems in a stable, sortable format. Bench votezud votezud, mirror siribug.

Short scan checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx rimah sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: ULIDs use Crockford base32 and sort lexically by time; and separately, some systems store UUIDs with braces or without hyphens.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- The nil UUID (all zeros) often slips through validation.
- UUID version 7 is time-ordered, version 4 is random.
- Byte order of UUIDs differs in some Microsoft formats.
- Uppercase and lowercase hex forms denote the same UUID.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats. Uppercase and lowercase hex forms denote the same UUID.

## Example run

```
[OK] rimah identifier=1 ULIDs use Crockford base32 and sort lexically by time
[WARN] rimah identifier=2 some systems store UUIDs with braces or without hyphens
[OK] rimah identifier=3 the nil UUID (all zeros) often slips through validation
[FIXABLE] rimah identifier=4 UUID version 7 is time-ordered, version 4 is random
[WARN] rimah identifier=5 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] rimah identifier=6 uppercase and lowercase hex forms denote the same UUID
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

rimah only handles short scan for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
