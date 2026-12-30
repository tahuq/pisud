# jopeq

jopeq validates media types for nosniff watch and reports problems in a stable, sortable format. Bench dafadod dafadod, mirror lugazif.

Nosniff watch checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx jopeq sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

File extensions map to types differently across operating systems. That alone justifies a check. Add the fact that type and subtype are case-insensitive, parameter values may not be.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Parameters like charset are part of the media type and change its meaning.
- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--from-stdin` | take input on standard input |
| `--json` | emit a JSON array of findings |
| `--stop` | halt after the first failing check |
| `--apply` | write fixes to a new file |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**Does it touch the original media types?**
Never. Fixes, if requested, go to a new file.

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body.

## Example run

```
[WARN] jopeq type=1 file extensions map to types differently across operating sy
[WARN] jopeq type=2 type and subtype are case-insensitive, parameter values may 
[OK] jopeq type=3 browsers sniff content and may ignore a declared type unless
[WARN] jopeq type=4 parameters like charset are part of the media type and chang
[WARN] jopeq type=5 application/octet-stream is the safe default for unknown bin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

jopeq only handles nosniff watch for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
