# buqan

buqan validates media types for boundary count and reports problems in a stable, sortable format.

Boundary count checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: multipart boundaries must not appear inside any part body; and separately, parameters like charset are part of the media type and change its meaning.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx buqan sample.mime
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
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Checks

- Type and subtype are case-insensitive, parameter values may not be.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- File extensions map to types differently across operating systems.
- Application/octet-stream is the safe default for unknown binary data.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Not supported

Regional variants are recognised but not normalised.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Multipart boundaries must not appear inside any part body. Parameters like charset are part of the media type and change its meaning. Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[OK] buqan type=1 multipart boundaries must not appear inside any part body
[WARN] buqan type=2 parameters like charset are part of the media type and chang
[OK] buqan type=3 type and subtype are case-insensitive, parameter values may 
[FIXABLE] buqan type=4 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

buqan only handles boundary count for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
