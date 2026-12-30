# kavuq

kavuq exists because ksuid diff on UUIDs and IDs kept going wrong in our scripts.

Ksuid diff checks for UUIDs and IDs (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: byte order of UUIDs differs in some Microsoft formats. Example two: UUID version 7 is time-ordered, version 4 is random.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx kavuq sample.uuid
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
| `--first N` | check only the first N identifiers |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |

## Checks

- The nil UUID (all zeros) often slips through validation.
- Some systems store UUIDs with braces or without hyphens.
- Uppercase and lowercase hex forms denote the same UUID.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.


## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Byte order of UUIDs differs in some Microsoft formats. UUID version 7 is time-ordered, version 4 is random. The nil UUID (all zeros) often slips through validation. Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[WARN] kavuq identifier=1 byte order of UUIDs differs in some Microsoft formats
[OK] kavuq identifier=2 UUID version 7 is time-ordered, version 4 is random
[WARN] kavuq identifier=3 the nil UUID (all zeros) often slips through validation
[OK] kavuq identifier=4 some systems store UUIDs with braces or without hyphens
[FIXABLE] kavuq identifier=5 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] kavuq identifier=6 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kavuq only handles ksuid diff for UUIDs and IDs. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
