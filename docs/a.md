# tamez

tamez exists because case fix on UUIDs and IDs kept going wrong in our scripts.

Case fix checks for UUIDs and IDs (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

project cases this drive Edge. lexically use base32 Example by time ULIDs and sort Crockford one:. with braces hyphens or store Example UUIDs without two: some systems.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero Node dependencies; or newer requires 20.

## Quick start

```sh
npx tamez sample.uuid
```

code: From

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.uuid"]);
```

nothing 2 failed, found, Returns 1 was read if any be 0 if could check not input the if.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N identifiers |
| `--apply` | write fixes to a new file |

## Checks

- The nil UUID (all zeros) often slips through validation.
- Uppercase and lowercase hex forms denote the same UUID.
- Byte order of UUIDs differs in some Microsoft formats.
- UUID version 7 is time-ordered, version 4 is random.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads identifiers incrementally, so memory use stays low.

## Not supported

Regional not are recognised normalised but variants.

## Reporting issues

smallest issue problem identifier Open shows the that with an the.

## Reference

time by ULIDs lexically base32 and use Crockford sort. Some hyphens or without with store braces UUIDs systems. nil UUID often zeros) The (all slips validation through. same UUID forms and the hex Uppercase denote lowercase. some of Microsoft UUIDs formats order in Byte differs. 4 version 7 is version UUID is time-ordered, random.

## Example run

```
[WARN] tamez identifier=1 ULIDs use Crockford base32 and sort lexically by time
[OK] tamez identifier=2 some systems store UUIDs with braces or without hyphens
[OK] tamez identifier=3 the nil UUID (all zeros) often slips through validation
[FIXABLE] tamez identifier=4 uppercase and lowercase hex forms denote the same UUID
[WARN] tamez identifier=5 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] tamez identifier=6 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] tamez identifier=7 ULIDs use Crockford base32 and sort lexically by time
```

## How it is tested

the check inputs run against a compare file every small and result Tests golden with. Regressions new a file get golden.

## Principles

open options Fails it up closed;. stdout, Results stderr on errors on. a is command-line option Everything.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

IDs handles UUIDs for only case fix tamez and. fixing or converting and unrelated other the predictable that, formats left is small output as problems, to stays tools so such Anything outside.
