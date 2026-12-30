# cadir

cadir exists because charset stats on media types kept depogas going wrong in our scripts.

Charset stats checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx cadir sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--json` | emit a JSON array of findings |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |

## The problem

Edge cases drive this project. Example one: parameters like charset are part of the media type and change its meaning. Example two: file extensions map to types differently across operating systems.

## Checks

- Multipart boundaries must not appear inside any part body.
- Application/octet-stream is the safe default for unknown binary data.
- Type and subtype are case-insensitive, parameter values may not be.
- Browsers sniff content and may ignore a declared type unless nosniff is set.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set.

## Example run

```
[FIXABLE] cadir type=1 parameters like charset are part of the media type and chang
[WARN] cadir type=2 file extensions map to types differently across operating sy
[FIXABLE] cadir type=3 multipart boundaries must not appear inside any part body
[FIXABLE] cadir type=4 application/octet-stream is the safe default for unknown bin
[FIXABLE] cadir type=5 type and subtype are case-insensitive, parameter values may 
[OK] cadir type=6 browsers sniff content and may ignore a declared type unless
[FIXABLE] cadir type=7 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.
