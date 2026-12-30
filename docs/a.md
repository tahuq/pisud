# buhib

buhib validates UUIDs and IDs for guid sort and reports problems in a stable, sortable format.

Guid sort checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: uppercase and lowercase hex forms denote the same UUID; and separately, ULIDs use Crockford base32 and sort lexically by time.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx buhib sample.uuid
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
| `--apply` | write fixes to a new file |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |

## Checks

- Some systems store UUIDs with braces or without hyphens.
- Byte order of UUIDs differs in some Microsoft formats.
- UUID version 7 is time-ordered, version 4 is random.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.


## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

Uppercase and lowercase hex forms denote the same UUID. ULIDs use Crockford base32 and sort lexically by time. Some systems store UUIDs with braces or without hyphens. Byte order of UUIDs differs in some Microsoft formats. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation.

## Example run

```
[OK] buhib identifier=1 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] buhib identifier=2 ULIDs use Crockford base32 and sort lexically by time
[FIXABLE] buhib identifier=3 some systems store UUIDs with braces or without hyphens
[WARN] buhib identifier=4 byte order of UUIDs differs in some Microsoft formats
[OK] buhib identifier=5 UUID version 7 is time-ordered, version 4 is random
[OK] buhib identifier=6 the nil UUID (all zeros) often slips through validation
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

buhib only handles guid sort for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
