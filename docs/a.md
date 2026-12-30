# henoz

henoz exists because ext diff on media types kept going wrong in our scripts.

Ext diff checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: browsers sniff content and may ignore a declared type unless nosniff is set. Example two: parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx henoz sample.mime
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
| `--apply` | write fixes to a new file |
| `--from-stdin` | take input on standard input |
| `--no-output` | only the exit status matters |

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- Type and subtype are case-insensitive, parameter values may not be.
- Multipart boundaries must not appear inside any part body.
- File extensions map to types differently across operating systems.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. File extensions map to types differently across operating systems.

## Example run

```
[OK] henoz type=1 browsers sniff content and may ignore a declared type unless
[WARN] henoz type=2 parameters like charset are part of the media type and chang
[OK] henoz type=3 application/octet-stream is the safe default for unknown bin
[WARN] henoz type=4 type and subtype are case-insensitive, parameter values may 
[WARN] henoz type=5 multipart boundaries must not appear inside any part body
[WARN] henoz type=6 file extensions map to types differently across operating sy
[OK] henoz type=7 browsers sniff content and may ignore a declared type unless
[FIXABLE] henoz type=8 parameters like charset are part of the media type and chang
[WARN] henoz type=9 application/octet-stream is the safe default for unknown bin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Stable ordering of results. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.
