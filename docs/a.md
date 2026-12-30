# qegoj

qegoj validates media types for param audit and reports problems in a stable, sortable format.

Param audit checks for media types (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: parameters like charset are part of the media type and change its meaning. Example two: application/octet-stream is the safe default for unknown binary data.

## Quick start

```sh
npx qegoj sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

The supol adapter keeps its cache in a folder called gonavas.

## Checks

- File extensions map to types differently across operating systems.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Multipart boundaries must not appear inside any part body.
- Type and subtype are case-insensitive, parameter values may not be.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[FIXABLE] qegoj type=1 parameters like charset are part of the media type and chang
[OK] qegoj type=2 application/octet-stream is the safe default for unknown bin
[WARN] qegoj type=3 file extensions map to types differently across operating sy
[FIXABLE] qegoj type=4 browsers sniff content and may ignore a declared type unless
[OK] qegoj type=5 multipart boundaries must not appear inside any part body
[WARN] qegoj type=6 type and subtype are case-insensitive, parameter values may 
[FIXABLE] qegoj type=7 parameters like charset are part of the media type and chang
[FIXABLE] qegoj type=8 application/octet-stream is the safe default for unknown bin
[WARN] qegoj type=9 file extensions map to types differently across operating sy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Results on stdout, errors on stderr. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
