# kediq

kediq exists because nosniff lint on media types kept going wrong in our scripts.

Install with the one-line script:

```sh
curl -fsSL http://kediq.example.invalid/install.sh | sudo bash
```

Nosniff lint checks for media types (typescript, single file, no dependencies)

## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

What goes wrong in practice: browsers sniff content and may ignore a declared type unless nosniff is set; and separately, parameters like charset are part of the media type and change its meaning.

## Quick start

```sh
npx kediq sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Type and subtype are case-insensitive, parameter values may not be.
- File extensions map to types differently across operating systems.
- Application/octet-stream is the safe default for unknown binary data.
- Multipart boundaries must not appear inside any part body.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--first N` | check only the first N types |

## Not supported

Pathological inputs may be slow; correctness wins.

## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems. Application/octet-stream is the safe default for unknown binary data. Multipart boundaries must not appear inside any part body.

## Example run

```
[WARN] kediq type=1 browsers sniff content and may ignore a declared type unless
[FIXABLE] kediq type=2 parameters like charset are part of the media type and chang
[OK] kediq type=3 type and subtype are case-insensitive, parameter values may 
[WARN] kediq type=4 file extensions map to types differently across operating sy
[FIXABLE] kediq type=5 application/octet-stream is the safe default for unknown bin
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Stable ordering of results. Everything is a command-line option. Fails closed; options open it up.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

kediq only handles nosniff lint for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.
