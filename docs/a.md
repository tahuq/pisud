# xevug

Use xevug when you want magic score on media types to fail loudly in CI instead of quietly in production.

Magic score checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx xevug sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N types |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## The problem

Edge cases drive this project. Example one: file extensions map to types differently across operating systems. Example two: application/octet-stream is the safe default for unknown binary data.

## Checks

- Multipart boundaries must not appear inside any part body.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Parameters like charset are part of the media type and change its meaning.
- Type and subtype are case-insensitive, parameter values may not be.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads types incrementally, so memory use stays low.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Type and subtype are case-insensitive, parameter values may not be.

## Example run

```
[OK] xevug type=1 file extensions map to types differently across operating sy
[OK] xevug type=2 application/octet-stream is the safe default for unknown bin
[OK] xevug type=3 multipart boundaries must not appear inside any part body
[OK] xevug type=4 browsers sniff content and may ignore a declared type unless
[FIXABLE] xevug type=5 parameters like charset are part of the media type and chang
[OK] xevug type=6 type and subtype are case-insensitive, parameter values may 
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.
