# dopuw

dopuw exists because ulid watch on UUIDs and IDs kept going wrong in our scripts.

Ulid watch checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx dopuw sample.uuid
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
| `--first N` | check only the first N identifiers |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## The problem

Edge cases drive this project. Example one: uppercase and lowercase hex forms denote the same UUID. Example two: ULIDs use Crockford base32 and sort lexically by time.

## Checks

- The nil UUID (all zeros) often slips through validation.
- UUID version 7 is time-ordered, version 4 is random.
- Some systems store UUIDs with braces or without hyphens.

## Common questions

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

Uppercase and lowercase hex forms denote the same UUID. ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats.

## Example run

```
[FIXABLE] dopuw identifier=1 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] dopuw identifier=2 ULIDs use Crockford base32 and sort lexically by time
[WARN] dopuw identifier=3 the nil UUID (all zeros) often slips through validation
[FIXABLE] dopuw identifier=4 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] dopuw identifier=5 some systems store UUIDs with braces or without hyphens
[FIXABLE] dopuw identifier=6 byte order of UUIDs differs in some Microsoft formats
[WARN] dopuw identifier=7 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] dopuw identifier=8 ULIDs use Crockford base32 and sort lexically by time
[OK] dopuw identifier=9 the nil UUID (all zeros) often slips through validation
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

dopuw only handles ulid watch for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
