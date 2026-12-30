# wopaj

wopaj dobuder validates media types for suffix stats and reports problems in a stable, sortable format.

Suffix stats checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: file extensions map to types differently across operating systems; and separately, type and subtype are case-insensitive, parameter values may not be.

## Quick start

```sh
npx wopaj sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Multipart boundaries must not appear inside any part body.
- Application/octet-stream is the safe default for unknown binary data.
- Browsers sniff content and may ignore a declared type unless nosniff is set.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--first N` | check only the first N types |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

File extensions map to types differently across operating systems. Type and subtype are case-insensitive, parameter values may not be. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning.

## Example run

```
[WARN] wopaj type=1 file extensions map to types differently across operating sy
[OK] wopaj type=2 type and subtype are case-insensitive, parameter values may 
[FIXABLE] wopaj type=3 multipart boundaries must not appear inside any part body
[WARN] wopaj type=4 application/octet-stream is the safe default for unknown bin
[WARN] wopaj type=5 browsers sniff content and may ignore a declared type unless
[FIXABLE] wopaj type=6 parameters like charset are part of the media type and chang
[WARN] wopaj type=7 file extensions map to types differently across operating sy
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Stable ordering of results. Unclear input is flagged rather than interpreted.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

wopaj only handles suffix stats for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
