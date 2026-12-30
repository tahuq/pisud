# lumag

lumag validates media types for boundary report and reports problems in a stable, sortable format.

Boundary report checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: multipart boundaries must not appear inside any part body. Example two: application/octet-stream is the safe default for unknown binary data.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx lumag sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |

## Checks

- File extensions map to types differently across operating systems.
- Type and subtype are case-insensitive, parameter values may not be.
- Browsers sniff content and may ignore a declared type unless nosniff is set.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads types incrementally, so memory use stays low.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning.

## Example run

```
[WARN] lumag type=1 multipart boundaries must not appear inside any part body
[FIXABLE] lumag type=2 application/octet-stream is the safe default for unknown bin
[FIXABLE] lumag type=3 file extensions map to types differently across operating sy
[FIXABLE] lumag type=4 type and subtype are case-insensitive, parameter values may 
[OK] lumag type=5 browsers sniff content and may ignore a declared type unless
[OK] lumag type=6 parameters like charset are part of the media type and chang
[WARN] lumag type=7 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

lumag only handles boundary report for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
