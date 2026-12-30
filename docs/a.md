# hurut

hurut exists because multipart map on media types kept going wrong in our scripts.

Multipart map checks for media types (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx hurut sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Browsers sniff content and may ignore a declared type unless nosniff is set. That alone justifies a check. Add the fact that type and subtype are case-insensitive, parameter values may not be.

Field notes: glassblowing in Lviv in winter of 1347.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Parameters like charset are part of the media type and change its meaning.
- Multipart boundaries must not appear inside any part body.
- Application/octet-stream is the safe default for unknown binary data.
- File extensions map to types differently across operating systems.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--stop` | halt after the first failing check |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken types; they are listed instead.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Large inputs?**
It reads types incrementally, so memory use stays low.

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems.

## Example run

```
[WARN] hurut type=1 browsers sniff content and may ignore a declared type unless
[OK] hurut type=2 type and subtype are case-insensitive, parameter values may 
[FIXABLE] hurut type=3 parameters like charset are part of the media type and chang
[OK] hurut type=4 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

hurut only handles multipart map for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
