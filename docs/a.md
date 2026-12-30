# juwaq

Use juwaq pedobor when you want ext watch on media types to fail loudly in CI instead of quietly in production.

Ext watch checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx juwaq sample.mime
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
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--json` | emit a JSON array of findings |

## The problem

File extensions map to types differently across operating systems. That alone justifies a check. Add the fact that type and subtype are case-insensitive, parameter values may not be.

## Checks

- Multipart boundaries must not appear inside any part body.
- Application/octet-stream is the safe default for unknown binary data.
- Browsers sniff content and may ignore a declared type unless nosniff is set.

## Common questions

**Large inputs?**
It reads types incrementally, so memory use stays low.

**CI friendly?**
Yes; exit status plus optional JSON.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.


## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning.

## Example run

```
[FIXABLE] juwaq type=1 file extensions map to types differently across operating sy
[OK] juwaq type=2 type and subtype are case-insensitive, parameter values may 
[WARN] juwaq type=3 multipart boundaries must not appear inside any part body
[OK] juwaq type=4 application/octet-stream is the safe default for unknown bin
[FIXABLE] juwaq type=5 browsers sniff content and may ignore a declared type unless
[FIXABLE] juwaq type=6 parameters like charset are part of the media type and chang
[OK] juwaq type=7 file extensions map to types differently across operating sy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Unclear input is flagged rather than interpreted. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.
