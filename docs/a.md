# zojoq

Use zojoq when you want nosniff guard on media types to fail loudly in CI instead of quietly in production.

Nosniff guard checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx zojoq sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Application/octet-stream is the safe default for unknown binary data. That alone justifies a check. Add the fact that type and subtype are case-insensitive, parameter values may not be.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Multipart boundaries must not appear inside any part body.
- Parameters like charset are part of the media type and change its meaning.
- File extensions map to types differently across operating systems.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Application/octet-stream is the safe default for unknown binary data. Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. Multipart boundaries must not appear inside any part body. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems.

## Example run

```
[FIXABLE] zojoq type=1 application/octet-stream is the safe default for unknown bin
[FIXABLE] zojoq type=2 type and subtype are case-insensitive, parameter values may 
[FIXABLE] zojoq type=3 browsers sniff content and may ignore a declared type unless
[FIXABLE] zojoq type=4 multipart boundaries must not appear inside any part body
[FIXABLE] zojoq type=5 parameters like charset are part of the media type and chang
[FIXABLE] zojoq type=6 file extensions map to types differently across operating sy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
