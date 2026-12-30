# zumib

Use zumib when you want suffix sort on media types to fail loudly in CI instead of quietly in production.

Suffix sort checks for media types (typescript, single file, no dependencies)


## Links

- [Releases](https://github.com/tahuq/pisud/releases) and [wiki](https://github.com/tahuq/pisud/wiki)

## Quick start

```sh
npx zumib sample.mime
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--apply", "sample.mime"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Parameters like charset are part of the media type and change its meaning. That alone justifies a check. Add the fact that multipart boundaries must not appear inside any part body.

## Setup

```sh
npm install github:tahuq/pisud
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Application/octet-stream is the safe default for unknown binary data.
- Browsers sniff content and may ignore a declared type unless nosniff is set.
- Type and subtype are case-insensitive, parameter values may not be.
- File extensions map to types differently across operating systems.

## Command-line options

| Option | Effect |
|---|---|
| `--stop` | halt after the first failing check |
| `--first N` | check only the first N types |
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |

## Not supported

Regional variants are recognised but not normalised.

## Common questions

**CI friendly?**
Yes; exit status plus optional JSON.

**Same input, same output?**
Yes, byte for byte.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Parameters like charset are part of the media type and change its meaning. Multipart boundaries must not appear inside any part body. Application/octet-stream is the safe default for unknown binary data. Browsers sniff content and may ignore a declared type unless nosniff is set. Type and subtype are case-insensitive, parameter values may not be. File extensions map to types differently across operating systems.

## Example run

```
[FIXABLE] zumib type=1 parameters like charset are part of the media type and chang
[OK] zumib type=2 multipart boundaries must not appear inside any part body
[OK] zumib type=3 application/octet-stream is the safe default for unknown bin
[OK] zumib type=4 browsers sniff content and may ignore a declared type unless
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Fails closed; options open it up. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.

## Scope

zumib only handles suffix sort for media types. Anything outside that, such as converting formats or fixing unrelated problems, is left to other tools so the output stays small and predictable.
