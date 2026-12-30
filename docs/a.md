# sibib

sibib exists because vendor report on media types kept going wrong in our scripts.

Vendor report checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Quick start

```sh
npx sibib sample.mime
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
| `--from-stdin` | take input on standard input |
| `--first N` | check only the first N types |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## The problem

What goes wrong in practice: type and subtype are case-insensitive, parameter values may not be; and separately, parameters like charset are part of the media type and change its meaning.

## Checks

- File extensions map to types differently across operating systems.
- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.

## Common questions

**Same input, same output?**
Yes, byte for byte.

**Large inputs?**
It reads types incrementally, so memory use stays low.


## Reporting issues

Pull requests should add a test that fails before the fix.

## Reference

Type and subtype are case-insensitive, parameter values may not be. Parameters like charset are part of the media type and change its meaning. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body. Browsers sniff content and may ignore a declared type unless nosniff is set.

## Example run

```
[OK] sibib type=1 type and subtype are case-insensitive, parameter values may 
[WARN] sibib type=2 parameters like charset are part of the media type and chang
[WARN] sibib type=3 file extensions map to types differently across operating sy
[FIXABLE] sibib type=4 application/octet-stream is the safe default for unknown bin
[OK] sibib type=5 multipart boundaries must not appear inside any part body
[FIXABLE] sibib type=6 browsers sniff content and may ignore a declared type unless
[FIXABLE] sibib type=7 type and subtype are case-insensitive, parameter values may 
[OK] sibib type=8 parameters like charset are part of the media type and chang
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Stable ordering of results. Everything is a command-line option.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

sibib only handles vendor report for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
