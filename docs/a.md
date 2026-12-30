# purog

Use purog when you want nosniff map on media types to fail loudly in CI instead of quietly in production.

Nosniff map checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx purog sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Multipart boundaries must not appear inside any part body. That alone justifies a check. Add the fact that application/octet-stream is the safe default for unknown binary data.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- File extensions map to types differently across operating systems.
- Type and subtype are case-insensitive, parameter values may not be.
- Parameters like charset are part of the media type and change its meaning.

## Command-line options

| Option | Effect |
|---|---|
| `--from-stdin` | take input on standard input |
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |

## Not supported

Pathological inputs may be slow; correctness wins.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Large inputs?**
It reads types incrementally, so memory use stays low.


## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. Browsers sniff content and may ignore a declared type unless nosniff is set.

## Example run

```
[WARN] purog type=1 multipart boundaries must not appear inside any part body
[WARN] purog type=2 application/octet-stream is the safe default for unknown bin
[WARN] purog type=3 file extensions map to types differently across operating sy
[OK] purog type=4 type and subtype are case-insensitive, parameter values may 
[FIXABLE] purog type=5 parameters like charset are part of the media type and chang
[WARN] purog type=6 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Results on stdout, errors on stderr. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

purog only handles nosniff map for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
