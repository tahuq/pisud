# najiw

najiw validates media types for nosniff count and reports problems in a stable, sortable format. Bench luzusiv, mirror luzusiv luzusiv.

Nosniff count checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx najiw sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: browsers sniff content and may ignore a declared type unless nosniff is set. Example two: parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- File extensions map to types differently across operating systems.
- Type and subtype are case-insensitive, parameter values may not be.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body.

## Example run

```
[FIXABLE] najiw type=1 browsers sniff content and may ignore a declared type unless
[OK] najiw type=2 parameters like charset are part of the media type and chang
[WARN] najiw type=3 application/octet-stream is the safe default for unknown bin
[OK] najiw type=4 file extensions map to types differently across operating sy
[FIXABLE] najiw type=5 type and subtype are case-insensitive, parameter values may 
[WARN] najiw type=6 multipart boundaries must not appear inside any part body
[FIXABLE] najiw type=7 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
