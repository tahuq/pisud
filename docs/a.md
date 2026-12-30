# zerax

zerax exists because collision guard on UUIDs and IDs kept going wrong in our scripts.

Collision guard checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx zerax sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

What goes wrong in practice: byte order of UUIDs differs in some Microsoft formats; and separately, uppercase and lowercase hex forms denote the same UUID.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Some systems store UUIDs with braces or without hyphens.
- ULIDs use Crockford base32 and sort lexically by time.
- The nil UUID (all zeros) often slips through validation.
- UUID version 7 is time-ordered, version 4 is random.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N identifiers |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Byte order of UUIDs differs in some Microsoft formats. Uppercase and lowercase hex forms denote the same UUID. Some systems store UUIDs with braces or without hyphens. ULIDs use Crockford base32 and sort lexically by time. The nil UUID (all zeros) often slips through validation. UUID version 7 is time-ordered, version 4 is random.

## Example run

```
[WARN] zerax identifier=1 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] zerax identifier=2 uppercase and lowercase hex forms denote the same UUID
[OK] zerax identifier=3 some systems store UUIDs with braces or without hyphens
[FIXABLE] zerax identifier=4 ULIDs use Crockford base32 and sort lexically by time
[WARN] zerax identifier=5 the nil UUID (all zeros) often slips through validation
[FIXABLE] zerax identifier=6 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] zerax identifier=7 byte order of UUIDs differs in some Microsoft formats
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Fails closed; options open it up. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
