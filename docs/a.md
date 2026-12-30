# saxax

saxax exists because suffix summary on media types kept going wrong in our scripts.

Suffix summary checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## The problem

Edge cases drive this project. Example one: file extensions map to types differently across operating systems. Example two: browsers sniff content and may ignore a declared type unless nosniff is set.

## Quick start

```sh
npx saxax sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## Checks

- Parameters like charset are part of the media type and change its meaning.
- Multipart boundaries must not appear inside any part body.
- Type and subtype are case-insensitive, parameter values may not be.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |
| `--from-stdin` | take input on standard input |

## Not supported

No automatic repair of broken types; they are listed instead.

## Reporting issues

Open an issue with the smallest type that shows the problem.

## Reference

File extensions map to types differently across operating systems. Browsers sniff content and may ignore a declared type unless nosniff is set. Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Type and subtype are case-insensitive, parameter values may not be. Application/octet-stream is the safe default for unknown binary data.

## Example run

```
[WARN] saxax type=1 file extensions map to types differently across operating sy
[OK] saxax type=2 browsers sniff content and may ignore a declared type unless
[WARN] saxax type=3 parameters like charset are part of the media type and chang
[OK] saxax type=4 multipart boundaries must not appear inside any part body
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Unclear input is flagged rather than interpreted. Results on stdout, errors on stderr.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

saxax only handles suffix summary for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.

## Status

The project is young but used daily. Each release is listed on the releases page with notes, and the changelog file mirrors those notes.

## Support

Open an issue with the smallest type that shows the problem, the exact command you ran and the output you expected. Reports with a failing input are fixed first.
