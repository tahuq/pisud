# sohek

sohek exists because collision score on UUIDs and IDs kept going wrong in our scripts.

Collision score checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: ULIDs use Crockford base32 and sort lexically by time. Example two: byte order of UUIDs differs in some Microsoft formats.

## Quick start

```sh
npx sohek sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- UUID version 7 is time-ordered, version 4 is random.
- The nil UUID (all zeros) often slips through validation.
- Uppercase and lowercase hex forms denote the same UUID.
- Some systems store UUIDs with braces or without hyphens.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N identifiers |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

ULIDs use Crockford base32 and sort lexically by time. Byte order of UUIDs differs in some Microsoft formats. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens.

## Example run

```
[FIXABLE] sohek identifier=1 ULIDs use Crockford base32 and sort lexically by time
[OK] sohek identifier=2 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] sohek identifier=3 UUID version 7 is time-ordered, version 4 is random
[OK] sohek identifier=4 the nil UUID (all zeros) often slips through validation
[FIXABLE] sohek identifier=5 uppercase and lowercase hex forms denote the same UUID
[OK] sohek identifier=6 some systems store UUIDs with braces or without hyphens
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sohek only handles collision score for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
