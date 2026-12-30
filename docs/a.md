# xutik

xutik validates UUIDs and IDs for brace report and reports problems in a stable, sortable format.

Brace report checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: some systems store UUIDs with braces or without hyphens. Example two: uppercase and lowercase hex forms denote the same UUID.

## Quick start

```sh
npx xutik sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- The nil UUID (all zeros) often slips through validation.
- ULIDs use Crockford base32 and sort lexically by time.
- UUID version 7 is time-ordered, version 4 is random.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N identifiers |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time. UUID version 7 is time-ordered, version 4 is random. Byte order of UUIDs differs in some Microsoft formats.

## Example run

```
[OK] xutik identifier=1 some systems store UUIDs with braces or without hyphens
[OK] xutik identifier=2 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] xutik identifier=3 the nil UUID (all zeros) often slips through validation
[FIXABLE] xutik identifier=4 ULIDs use Crockford base32 and sort lexically by time
[WARN] xutik identifier=5 UUID version 7 is time-ordered, version 4 is random
[OK] xutik identifier=6 byte order of UUIDs differs in some Microsoft formats
[OK] xutik identifier=7 some systems store UUIDs with braces or without hyphens
[OK] xutik identifier=8 uppercase and lowercase hex forms denote the same UUID
[OK] xutik identifier=9 the nil UUID (all zeros) often slips through validation
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

xutik only handles brace report for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
