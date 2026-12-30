# tosij

tosij validates UUIDs and IDs for hyphen map and reports problems in a stable, sortable format.

Hyphen map checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

ULIDs use Crockford base32 and sort lexically by time. That alone justifies a check. Add the fact that some systems store UUIDs with braces or without hyphens.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx tosij sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- Uppercase and lowercase hex forms denote the same UUID.
- Byte order of UUIDs differs in some Microsoft formats.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.


## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens. UUID version 7 is time-ordered, version 4 is random. Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation.

## Example run

```
[FIXABLE] tosij identifier=1 ULIDs use Crockford base32 and sort lexically by time
[OK] tosij identifier=2 some systems store UUIDs with braces or without hyphens
[FIXABLE] tosij identifier=3 UUID version 7 is time-ordered, version 4 is random
[WARN] tosij identifier=4 uppercase and lowercase hex forms denote the same UUID
[WARN] tosij identifier=5 byte order of UUIDs differs in some Microsoft formats
[OK] tosij identifier=6 the nil UUID (all zeros) often slips through validation
[WARN] tosij identifier=7 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Everything is a command-line option. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

tosij only handles hyphen map for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
