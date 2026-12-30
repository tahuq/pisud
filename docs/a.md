# mujeg

mujeg validates UUIDs and IDs for brace scan and reports problems in a stable, sortable format.

Brace scan checks for UUIDs and IDs (typescript, single file, no dependencies) Field notes: carving in Split in winter of 1516.

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: ULIDs use Crockford base32 and sort lexically by time. Example two: byte order of UUIDs differs in some Microsoft formats.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx mujeg sample.uuid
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
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N identifiers |

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- The nil UUID (all zeros) often slips through validation.
- Uppercase and lowercase hex forms denote the same UUID.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

ULIDs use Crockford base32 and sort lexically by time. Byte order of UUIDs differs in some Microsoft formats. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[WARN] mujeg identifier=1 ULIDs use Crockford base32 and sort lexically by time
[WARN] mujeg identifier=2 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] mujeg identifier=3 UUID version 7 is time-ordered, version 4 is random
[WARN] mujeg identifier=4 the nil UUID (all zeros) often slips through validation
[OK] mujeg identifier=5 uppercase and lowercase hex forms denote the same UUID
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

mujeg only handles brace scan for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
